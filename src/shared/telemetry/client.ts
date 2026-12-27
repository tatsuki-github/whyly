'use client';

import type { ClientErrorKind, UiEventName } from '@/shared/telemetry/telemetry';

function postFireAndForget(endpoint: string, payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  try {
    const body = JSON.stringify(payload);
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      const sent = navigator.sendBeacon(endpoint, blob);
      if (sent) return;
    }
    void fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Telemetry must never interrupt user interactions
  }
}

export function trackUiEvent(eventName: UiEventName, detailTag?: string): void {
  if (typeof window === 'undefined') return;
  postFireAndForget('/api/events', {
    eventName,
    pathname: window.location.pathname,
    ...(detailTag ? { detailTag } : {}),
  });
}

export function reportClientError(params: {
  readonly errorKind: ClientErrorKind;
  readonly message: string;
  readonly pathname?: string;
}): void {
  if (typeof window === 'undefined') return;
  postFireAndForget('/api/client-error', {
    errorKind: params.errorKind,
    pathname: params.pathname ?? window.location.pathname,
    message: params.message.slice(0, 400),
  });
}
