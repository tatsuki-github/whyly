import { sha256Hex } from '@/features/explanation/domain/cache-key';

// Exactly 32 unambiguous characters (power of 2 => zero modulo bias when masking & 31).
const SYNC_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const SYNC_CODE_BODY_LENGTH = 16;
const SYNC_PREFIX = 'WHLY';
const SYNC_NORMALIZED_REGEX = /^WHLY([ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{16})$/;
const PARENT_SHARE_TOKEN_REGEX = /^[A-Za-z0-9_-]{32,80}$/;

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function formatSyncBody(body: string): string {
  return `${SYNC_PREFIX}-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8, 12)}-${body.slice(12, 16)}`;
}

export function generateSyncCode(): string {
  const bytes = new Uint8Array(SYNC_CODE_BODY_LENGTH);
  crypto.getRandomValues(bytes);
  let body = '';
  for (const byte of bytes) {
    body += SYNC_ALPHABET[byte & 31];
  }
  return formatSyncBody(body);
}

export function normalizeSyncCode(raw: string): string | null {
  const compact = raw
    .trim()
    .toUpperCase()
    .replace(/[\s\-_]+/g, '');
  const match = SYNC_NORMALIZED_REGEX.exec(compact);
  if (!match?.[1]) return null;
  return formatSyncBody(match[1]);
}

export async function hashSyncCode(normalizedCode: string): Promise<string> {
  return sha256Hex(`whyly-sync-v1:${normalizedCode}`);
}

export function generateParentShareToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

export function isValidParentShareToken(raw: string): boolean {
  return PARENT_SHARE_TOKEN_REGEX.test(raw);
}

export async function hashParentShareToken(token: string): Promise<string> {
  return sha256Hex(`whyly-parent-share-v1:${token}`);
}

export function computeShareExpiryIso(ttlDays: 7 | 30, now = new Date()): string {
  return new Date(now.getTime() + ttlDays * 24 * 60 * 60 * 1000).toISOString();
}

export function isShareLinkActive(
  link: { readonly expiresAt: string; readonly revokedAt: string | null },
  now = new Date(),
): boolean {
  if (link.revokedAt !== null) return false;
  const expiresMs = Date.parse(link.expiresAt);
  if (!Number.isFinite(expiresMs)) return false;
  return expiresMs > now.getTime();
}

export async function getHashedClientIpIdentifier(request: Request): Promise<string> {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const raw = cfIp || forwarded || 'unknown-client';
  return sha256Hex(`whyly-ip-rl-v1:${raw}`);
}
