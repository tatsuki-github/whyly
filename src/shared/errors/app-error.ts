export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'RATE_LIMITED'
  | 'LLM_TIMEOUT'
  | 'LLM_INVALID_OUTPUT'
  | 'EXTERNAL_ERROR'
  | 'INTERNAL_ERROR';

export interface FieldError {
  readonly field: string;
  readonly message: string;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly status: number;
  readonly title: string;
  readonly fieldErrors: readonly FieldError[];

  constructor(options: {
    code: ErrorCode;
    status: number;
    title: string;
    detail: string;
    fieldErrors?: readonly FieldError[];
  }) {
    super(options.detail);
    this.name = 'AppError';
    this.code = options.code;
    this.status = options.status;
    this.title = options.title;
    this.fieldErrors = options.fieldErrors ?? [];
  }
}

export function createRequestId(): string {
  return crypto.randomUUID();
}

export function toProblemResponse(error: unknown, requestId: string): Response {
  if (error instanceof AppError) {
    return Response.json(
      {
        type: `https://whyly.app/errors/${error.code.toLowerCase()}`,
        title: error.title,
        status: error.status,
        detail: error.message,
        code: error.code,
        requestId,
        ...(error.fieldErrors.length > 0 ? { errors: error.fieldErrors } : {}),
      },
      {
        status: error.status,
        headers: {
          'content-type': 'application/problem+json; charset=utf-8',
          'x-request-id': requestId,
        },
      },
    );
  }

  console.error(
    JSON.stringify({
      level: 'error',
      event: 'unhandled_api_error',
      requestId,
      errorMessage: error instanceof Error ? error.message : String(error),
    }),
  );

  return Response.json(
    {
      type: 'https://whyly.app/errors/internal_error',
      title: 'サーバーで問題が発生しました',
      status: 500,
      detail: '時間をおいてもう一度試してね。',
      code: 'INTERNAL_ERROR',
      requestId,
    },
    {
      status: 500,
      headers: {
        'content-type': 'application/problem+json; charset=utf-8',
        'x-request-id': requestId,
      },
    },
  );
}
