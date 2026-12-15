// Outbound HTTP behind a policy: timeout (mandatory), bounded retry with jitter, breaker, bulkhead.
//
// TODO(you):
//  - [ ] no client without an explicit timeout (default deny)
//  - [ ] retry only retryable classes (timeout, 5xx, 429); retry budget
//  - [ ] propagate trace + correlation headers
//  - [ ] map remote errors to InfrastructureError

export interface RequestPolicy {
  readonly timeoutMs: number;
  readonly maxRetries: number;
  readonly breaker?: { readonly failureThreshold: number; readonly cooldownMs: number };
}

export interface HttpRequest<TBody = unknown> {
  readonly method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  readonly url: string;
  readonly body?: TBody;
  readonly headers?: Readonly<Record<string, string>>;
}

export interface HttpResult<TResponse = unknown> {
  readonly status: number;
  readonly body: TResponse;
}

export interface ResilientHttpClient {
  request<TResponse>(req: HttpRequest, policy: RequestPolicy): Promise<HttpResult<TResponse>>;
}
