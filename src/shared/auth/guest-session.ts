import { sha256Hex } from '@/features/explanation/domain/cache-key';

export const GUEST_COOKIE_NAME = 'whyly_guest';

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(value: string): Uint8Array<ArrayBuffer> | null {
  try {
    const padded = value
      .replace(/-/g, '+')
      .replace(/_/g, '/')
      .padEnd(Math.ceil(value.length / 4) * 4, '=');
    const binary = atob(padded);
    const buffer = new ArrayBuffer(binary.length);
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
}

export function generateGuestToken(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

export async function signGuestToken(token: string, secret: string): Promise<string> {
  const key = await importHmacKey(secret);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(token));
  return `${token}.${base64UrlEncode(new Uint8Array(signature))}`;
}

export async function verifySignedGuestToken(
  cookieValue: string | undefined,
  secret: string,
): Promise<string | null> {
  if (!cookieValue) return null;
  const parts = cookieValue.split('.');
  if (parts.length !== 2) return null;
  const [token, sigB64] = parts;
  if (!token || !sigB64 || token.length < 16) return null;

  const sigBytes = base64UrlDecode(sigB64);
  if (!sigBytes) return null;

  const key = await importHmacKey(secret);
  const valid = await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(token));
  return valid ? token : null;
}

export async function hashGuestToken(token: string): Promise<string> {
  return sha256Hex(`whyly-guest-v1:${token}`);
}

export function parseCookieHeader(header: string | null, name: string): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(';')) {
    const trimmed = part.trim();
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    if (key === name) {
      return decodeURIComponent(trimmed.slice(eqIndex + 1).trim());
    }
  }
  return undefined;
}

export function buildGuestCookieHeader(signedValue: string, isSecure: boolean): string {
  const attrs = [
    `${GUEST_COOKIE_NAME}=${encodeURIComponent(signedValue)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${60 * 60 * 24 * 180}`,
  ];
  if (isSecure) attrs.push('Secure');
  return attrs.join('; ');
}

export const LAST_ACTIVE_REFRESH_INTERVAL_MS = 10 * 60 * 1000;

export function shouldRefreshLastActive(
  lastActiveIso: string | null | undefined,
  nowMs: number,
  intervalMs = LAST_ACTIVE_REFRESH_INTERVAL_MS,
): boolean {
  if (!lastActiveIso) return true;
  const lastMs = Date.parse(lastActiveIso);
  if (!Number.isFinite(lastMs)) return true;
  return nowMs - lastMs >= intervalMs;
}
