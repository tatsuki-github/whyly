import { requireSessionSecret } from '@/shared/config/runtime-env';
import type { WhylyDb } from '@/shared/db/client';
import { learnerDeviceTokens, learners } from '@/shared/db/schema';
import { eq } from 'drizzle-orm';
import {
  GUEST_COOKIE_NAME,
  buildGuestCookieHeader,
  generateGuestToken,
  hashGuestToken,
  parseCookieHeader,
  shouldRefreshLastActive,
  signGuestToken,
  verifySignedGuestToken,
} from './guest-session';

export interface ResolvedLearner {
  readonly learnerId: string;
  readonly isNew: boolean;
  readonly setCookieHeader: string | null;
}

async function lookupLearnerByTokenHash(
  db: WhylyDb,
  tokenHash: string,
): Promise<{
  readonly learnerId: string;
  readonly matchedDeviceToken: boolean;
  readonly learnerLastActiveAt: string | null;
  readonly deviceLastActiveAt: string | null;
} | null> {
  const primary = await db
    .select({ id: learners.id, lastActiveAt: learners.lastActiveAt })
    .from(learners)
    .where(eq(learners.anonymousTokenHash, tokenHash))
    .get();
  if (primary) {
    return {
      learnerId: primary.id,
      matchedDeviceToken: false,
      learnerLastActiveAt: primary.lastActiveAt,
      deviceLastActiveAt: null,
    };
  }

  const device = await db
    .select({
      learnerId: learnerDeviceTokens.learnerId,
      deviceLastActiveAt: learnerDeviceTokens.lastActiveAt,
      learnerLastActiveAt: learners.lastActiveAt,
    })
    .from(learnerDeviceTokens)
    .innerJoin(learners, eq(learnerDeviceTokens.learnerId, learners.id))
    .where(eq(learnerDeviceTokens.tokenHash, tokenHash))
    .get();
  if (device) {
    return {
      learnerId: device.learnerId,
      matchedDeviceToken: true,
      learnerLastActiveAt: device.learnerLastActiveAt,
      deviceLastActiveAt: device.deviceLastActiveAt,
    };
  }

  return null;
}

export async function findGuestLearnerIdReadOnly(
  cookieHeader: string | null,
  db: WhylyDb,
): Promise<string | null> {
  if (!cookieHeader) return null;
  const secret = requireSessionSecret();
  const rawCookie = parseCookieHeader(cookieHeader, GUEST_COOKIE_NAME);
  const verifiedToken = await verifySignedGuestToken(rawCookie, secret);
  if (!verifiedToken) return null;

  const tokenHash = await hashGuestToken(verifiedToken);
  const match = await lookupLearnerByTokenHash(db, tokenHash);
  return match?.learnerId ?? null;
}

export async function resolveGuestLearner(request: Request, db: WhylyDb): Promise<ResolvedLearner> {
  const secret = requireSessionSecret();
  const url = new URL(request.url);
  const isSecure = url.protocol === 'https:';
  const rawCookie = parseCookieHeader(request.headers.get('cookie'), GUEST_COOKIE_NAME);

  const verifiedToken = await verifySignedGuestToken(rawCookie, secret);
  if (verifiedToken) {
    const tokenHash = await hashGuestToken(verifiedToken);
    const match = await lookupLearnerByTokenHash(db, tokenHash);

    if (match) {
      const nowMs = Date.now();
      const now = new Date(nowMs).toISOString();
      if (shouldRefreshLastActive(match.learnerLastActiveAt, nowMs)) {
        await db
          .update(learners)
          .set({ lastActiveAt: now })
          .where(eq(learners.id, match.learnerId));
      }
      if (match.matchedDeviceToken && shouldRefreshLastActive(match.deviceLastActiveAt, nowMs)) {
        await db
          .update(learnerDeviceTokens)
          .set({ lastActiveAt: now })
          .where(eq(learnerDeviceTokens.tokenHash, tokenHash));
      }
      return { learnerId: match.learnerId, isNew: false, setCookieHeader: null };
    }
  }

  const newToken = generateGuestToken();
  const tokenHash = await hashGuestToken(newToken);
  const signed = await signGuestToken(newToken, secret);
  const learnerId = crypto.randomUUID();
  const now = new Date().toISOString();

  await db.insert(learners).values({
    id: learnerId,
    kind: 'guest',
    anonymousTokenHash: tokenHash,
    planTier: 'free',
    createdAt: now,
    lastActiveAt: now,
  });

  return {
    learnerId,
    isNew: true,
    setCookieHeader: buildGuestCookieHeader(signed, isSecure),
  };
}

export function attachGuestCookie(response: Response, setCookieHeader: string | null): Response {
  if (!setCookieHeader) return response;
  const headers = new Headers(response.headers);
  headers.append('set-cookie', setCookieHeader);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
