import { detectAndMaskPii } from '@/shared/security/pii-guard';
import { z } from 'zod';

export const CLIENT_ERROR_KINDS = [
  'chunk_load',
  'window_error',
  'unhandled_rejection',
  'react_boundary',
  'api_fetch',
] as const;
export type ClientErrorKind = (typeof CLIENT_ERROR_KINDS)[number];

export const UI_EVENT_NAMES = [
  'specimen_tab_switch',
  'pricing_checkout_click',
  'pricing_portal_click',
  'print_worksheet_click',
  'mock_test_reveal_click',
  'exam_scope_pin_toggle',
  'share_click',
  'spaced_next_click',
] as const;
export type UiEventName = (typeof UI_EVENT_NAMES)[number];

export const BROWSER_FAMILIES = [
  'line_inapp',
  'x_inapp',
  'instagram_inapp',
  'tiktok_inapp',
  'safari_ios',
  'chrome_mobile',
  'chrome_desktop',
  'safari_desktop',
  'firefox',
  'edge',
  'other',
] as const;
export type BrowserFamily = (typeof BROWSER_FAMILIES)[number];

export const ClientErrorPayloadSchema = z.object({
  errorKind: z.enum(CLIENT_ERROR_KINDS),
  pathname: z.string().max(300).optional(),
  message: z.string().max(500).optional(),
});
export type ClientErrorPayload = z.infer<typeof ClientErrorPayloadSchema>;

export const UiEventPayloadSchema = z.object({
  eventName: z.enum(UI_EVENT_NAMES),
  pathname: z.string().max(300).optional(),
  detailTag: z
    .string()
    .regex(/^[a-z0-9_-]{1,32}$/)
    .optional(),
});
export type UiEventPayload = z.infer<typeof UiEventPayloadSchema>;

const CHUNK_ERROR_PATTERNS: readonly RegExp[] = [
  /ChunkLoadError/i,
  /Loading chunk [\w-]+ failed/i,
  /Failed to fetch dynamically imported module/i,
  /Importing a module script failed/i,
  /error loading dynamically imported module/i,
  /Unable to preload CSS/i,
];

export function isChunkLoadErrorMessage(message: string): boolean {
  return CHUNK_ERROR_PATTERNS.some((re) => re.test(message));
}

/**
 * Strips query/hash and replaces dynamic IDs/tokens with placeholders so
 * share tokens, session UUIDs, or query strings never enter telemetry storage.
 */
export function normalizeRoutePattern(rawPath: string | null | undefined): string {
  if (!rawPath) return '/';
  const withoutOrigin = rawPath.replace(/^https?:\/\/[^/]+/i, '');
  const pathOnly = (withoutOrigin.split(/[?#]/)[0] ?? '/').trim();
  if (!pathOnly.startsWith('/')) return '/';

  const normalized = pathOnly
    .replace(/^\/sessions\/[^/]+(?:\/.*)?$/i, '/sessions/:id')
    .replace(/^\/s\/[^/]+(?:\/.*)?$/i, '/s/:token')
    .replace(/^\/p\/[^/]+(?:\/.*)?$/i, '/p/:id')
    .replace(/^\/u\/[^/]+(?:\/.*)?$/i, '/u/:id')
    .replace(/\/{2,}/g, '/');

  return normalized.slice(0, 80) || '/';
}

export function detectBrowserFamily(userAgent: string | null | undefined): BrowserFamily {
  const ua = userAgent ?? '';
  if (!ua) return 'other';
  if (/\bLine\//i.test(ua)) return 'line_inapp';
  if (/Twitter|X-App/i.test(ua)) return 'x_inapp';
  if (/Instagram/i.test(ua)) return 'instagram_inapp';
  if (/BytedanceWebview|TikTok|musical_ly/i.test(ua)) return 'tiktok_inapp';
  if (/Edg\//i.test(ua) || /EdgiOS|EdgA/i.test(ua)) return 'edge';
  if (/Firefox|FxiOS/i.test(ua)) return 'firefox';
  const isIos = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  if (isIos && /CriOS/i.test(ua)) return 'chrome_mobile';
  if (isAndroid && /Chrome\//i.test(ua)) return 'chrome_mobile';
  if (isIos && /Safari/i.test(ua)) return 'safari_ios';
  if (/Chrome\//i.test(ua)) return 'chrome_desktop';
  if (/Safari\//i.test(ua)) return 'safari_desktop';
  return 'other';
}

export function sanitizeErrorMessage(raw: string | null | undefined): string {
  const collapsed = (raw ?? 'unknown_error').replace(/\s+/g, ' ').trim();
  if (!collapsed) return 'unknown_error';
  const masked = detectAndMaskPii(collapsed.slice(0, 300)).maskedText;
  return masked.slice(0, 200) || 'unknown_error';
}
