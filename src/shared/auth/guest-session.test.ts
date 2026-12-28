import { describe, expect, it } from 'vitest';
import {
  buildGuestCookieHeader,
  generateGuestToken,
  hashGuestToken,
  parseCookieHeader,
  shouldRefreshLastActive,
  signGuestToken,
  verifySignedGuestToken,
} from './guest-session';

const TEST_SECRET = 'unit-test-secret-key-at-least-32-chars-long';

describe('guest-session HMAC token handling', () => {
  it('signs and verifies a valid token', async () => {
    const token = generateGuestToken();
    const signed = await signGuestToken(token, TEST_SECRET);
    const verified = await verifySignedGuestToken(signed, TEST_SECRET);
    expect(verified).toBe(token);
  });

  it('rejects tampered token or tampered signature', async () => {
    const token = generateGuestToken();
    const signed = await signGuestToken(token, TEST_SECRET);
    const [rawToken, sig] = signed.split('.');
    expect(await verifySignedGuestToken(`${rawToken}x.${sig}`, TEST_SECRET)).toBeNull();
    expect(await verifySignedGuestToken(`${rawToken}.${sig}a`, TEST_SECRET)).toBeNull();
    expect(await verifySignedGuestToken(signed, 'different-secret-key-123456789012345')).toBeNull();
  });

  it('rejects malformed or missing cookie values', async () => {
    expect(await verifySignedGuestToken(undefined, TEST_SECRET)).toBeNull();
    expect(await verifySignedGuestToken('not-signed', TEST_SECRET)).toBeNull();
    expect(await verifySignedGuestToken('short.sig', TEST_SECRET)).toBeNull();
  });

  it('hashes tokens deterministically without storing raw value', async () => {
    const token = generateGuestToken();
    const hash = await hashGuestToken(token);
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).not.toContain(token);
  });

  it('parses cookie headers and builds secure cookie attributes', () => {
    const parsed = parseCookieHeader('foo=bar; whyly_guest=abc.def; baz=1', 'whyly_guest');
    expect(parsed).toBe('abc.def');
    const setCookie = buildGuestCookieHeader('abc.def', true);
    expect(setCookie).toContain('HttpOnly');
    expect(setCookie).toContain('SameSite=Lax');
    expect(setCookie).toContain('Secure');
  });

  it('throttles lastActiveAt writes to once per 10 minutes', () => {
    const nowMs = Date.parse('2026-12-28T11:30:00.000Z');
    expect(shouldRefreshLastActive('2026-12-28T11:29:30.000Z', nowMs)).toBe(false);
    expect(shouldRefreshLastActive('2026-12-28T11:20:00.001Z', nowMs)).toBe(false);
    expect(shouldRefreshLastActive('2026-12-28T11:20:00.000Z', nowMs)).toBe(true);
    expect(shouldRefreshLastActive('2026-12-28T10:00:00.000Z', nowMs)).toBe(true);
    expect(shouldRefreshLastActive(null, nowMs)).toBe(true);
    expect(shouldRefreshLastActive('not-a-date', nowMs)).toBe(true);
  });
});
