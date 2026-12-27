import { describe, expect, it } from 'vitest';
import {
  detectBrowserFamily,
  isChunkLoadErrorMessage,
  normalizeRoutePattern,
  sanitizeErrorMessage,
} from './telemetry';

describe('telemetry pure helpers', () => {
  it('strips query strings, hashes, and masks dynamic tokens/IDs', () => {
    expect(normalizeRoutePattern('/sessions/abc-123?foo=bar')).toBe('/sessions/:id');
    expect(normalizeRoutePattern('/s/super-secret-token#top')).toBe('/s/:token');
    expect(normalizeRoutePattern('/p/math_j1_01?utm=x')).toBe('/p/:id');
    expect(normalizeRoutePattern('/u/j2_linear_function')).toBe('/u/:id');
    expect(normalizeRoutePattern('/practice?subject=math')).toBe('/practice');
    expect(normalizeRoutePattern('https://whyly.dev/pricing?ref=1')).toBe('/pricing');
    expect(normalizeRoutePattern('')).toBe('/');
  });

  it('classifies in-app and mobile/desktop browser families accurately', () => {
    expect(
      detectBrowserFamily('Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Line/14.0.0 Safari/604.1'),
    ).toBe('line_inapp');
    expect(detectBrowserFamily('Mozilla/5.0 (iPhone) Instagram 310.0')).toBe('instagram_inapp');
    expect(detectBrowserFamily('Mozilla/5.0 (iPhone) Twitter for iPhone')).toBe('x_inapp');
    expect(
      detectBrowserFamily(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile Safari/604.1',
      ),
    ).toBe('safari_ios');
    expect(
      detectBrowserFamily('Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0 Mobile'),
    ).toBe('chrome_mobile');
    expect(
      detectBrowserFamily('Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/130.0 Safari/537.36'),
    ).toBe('chrome_desktop');
    expect(detectBrowserFamily(null)).toBe('other');
  });

  it('detects dynamic chunk/stale-deploy error messages', () => {
    expect(isChunkLoadErrorMessage('ChunkLoadError: Loading chunk 123 failed.')).toBe(true);
    expect(
      isChunkLoadErrorMessage(
        'TypeError: Failed to fetch dynamically imported module: https://whyly.dev/_next/static/chunks/abc.js',
      ),
    ).toBe(true);
    expect(isChunkLoadErrorMessage('Importing a module script failed.')).toBe(true);
    expect(isChunkLoadErrorMessage('Cannot read properties of undefined')).toBe(false);
  });

  it('masks PII and caps error messages at 200 chars', () => {
    const raw = `Error for user test@example.com or 090-1234-5678\n${'x'.repeat(260)}`;
    const sanitized = sanitizeErrorMessage(raw);
    expect(sanitized).not.toContain('test@example.com');
    expect(sanitized).not.toContain('090-1234-5678');
    expect(sanitized.length).toBeLessThanOrEqual(200);
  });
});
