import { describe, expect, it } from 'vitest';
import {
  computeShareExpiryIso,
  generateParentShareToken,
  generateSyncCode,
  hashParentShareToken,
  hashSyncCode,
  isShareLinkActive,
  isValidParentShareToken,
  normalizeSyncCode,
} from './sync-and-share';

describe('sync-and-share crypto helpers', () => {
  it('generates unambiguous 80-bit sync codes and normalizes user input strictly', () => {
    const code = generateSyncCode();
    expect(code).toMatch(
      /^WHLY-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}(-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}){3}$/,
    );
    expect(normalizeSyncCode(code.toLowerCase().replace(/-/g, ' '))).toBe(code);
    expect(normalizeSyncCode('WHLY-0000-1111-OOOO-IIII')).toBeNull();
    expect(normalizeSyncCode('WRONG-AAAA-BBBB-CCCC-DDDD')).toBeNull();
    expect(normalizeSyncCode('short')).toBeNull();
  });

  it('produces domain-separated deterministic SHA-256 hashes for sync codes and share tokens', async () => {
    const code = generateSyncCode();
    const h1 = await hashSyncCode(code);
    const h2 = await hashSyncCode(code);
    expect(h1).toBe(h2);
    expect(h1).toHaveLength(64);
    expect(h1).not.toContain(code);

    const token = generateParentShareToken();
    expect(isValidParentShareToken(token)).toBe(true);
    expect(isValidParentShareToken('short')).toBe(false);
    expect(isValidParentShareToken('../bad!token'.repeat(4))).toBe(false);

    const th = await hashParentShareToken(token);
    expect(th).toHaveLength(64);
    expect(th).not.toBe(await hashSyncCode(code));
  });

  it('evaluates share link expiry and revocation accurately', () => {
    const now = new Date('2026-12-27T00:00:00.000Z');
    const expires7 = computeShareExpiryIso(7, now);
    expect(expires7).toBe('2027-01-03T00:00:00.000Z');
    expect(isShareLinkActive({ expiresAt: expires7, revokedAt: null }, now)).toBe(true);
    expect(
      isShareLinkActive({ expiresAt: expires7, revokedAt: '2026-12-28T00:00:00.000Z' }, now),
    ).toBe(false);
    expect(isShareLinkActive({ expiresAt: '2026-12-26T23:59:59.000Z', revokedAt: null }, now)).toBe(
      false,
    );
  });
});
