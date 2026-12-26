import { requireSessionSecret } from '@/shared/config/runtime-env';
import type { WhylyDb } from '@/shared/db/client';
import { learners } from '@/shared/db/schema';
import { eq } from 'drizzle-orm';
import {
  GUEST_COOKIE_NAME,
  buildGuestCookieHeader,
  generateGuestToken,
  hashGuestToken,
  parseCookieHeader,
  signGuestToken,
  verifySignedGuestToken,
} from './guest-session';

export interface ResolvedLearner {
  readonly learnerId: string;
  readonly isNew: boolean;
  readonly setCookieHeader: string | null;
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
  const existing = await db
    .select({ id: learners.id })
    .from(learners)
    .where(eq(learners.anonymousTokenHash, tokenHash))
    .get();
  return existing?.id ?? null;
}

export async function resolveGuestLearner(request: Request, db: WhylyDb): Promise<ResolvedLearner> {
  const secret = requireSessionSecret();
  const url = new URL(request.url);
  const isSecure = url.protocol === 'https:';
  const rawCookie = parseCookieHeader(request.headers.get('cookie'), GUEST_COOKIE_NAME);

  const verifiedToken = await verifySignedGuestToken(rawCookie, secret);
  if (verifiedToken) {
    const tokenHash = await hashGuestToken(verifiedToken);
    const existing = await db
      .select({ id: learners.id })
      .from(learners)
      .where(eq(learners.anonymousTokenHash, tokenHash))
      .get();

    if (existing) {
      await db
        .update(learners)
        .set({ lastActiveAt: new Date().toISOString() })
        .where(eq(learners.id, existing.id));
      return { learnerId: existing.id, isNew: false, setCookieHeader: null };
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
