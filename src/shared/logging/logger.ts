export interface LogPayload {
  readonly event: string;
  readonly requestId: string;
  readonly learnerId?: string;
  readonly sessionId?: string;
  readonly unitId?: string;
  readonly model?: string;
  readonly promptVersion?: string;
  readonly cacheHit?: boolean;
  readonly latencyMs?: number;
  readonly inputTokens?: number;
  readonly outputTokens?: number;
  readonly estimatedCostMicrousd?: number;
  readonly errorCode?: string;
  readonly detail?: string;
}

export function logInfo(payload: LogPayload): void {
  console.log(
    JSON.stringify({
      level: 'info',
      ts: new Date().toISOString(),
      ...payload,
    }),
  );
}

export function logWarn(payload: LogPayload): void {
  console.warn(
    JSON.stringify({
      level: 'warn',
      ts: new Date().toISOString(),
      ...payload,
    }),
  );
}

export function logError(payload: LogPayload): void {
  console.error(
    JSON.stringify({
      level: 'error',
      ts: new Date().toISOString(),
      ...payload,
    }),
  );
}
