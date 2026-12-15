// libs/platform-http/src/resilient-client.ts
//
// WHAT      Types for the outbound HTTP client contract: request, result, mandatory policy.
// WHY HERE  outbound calls are cross-cutting: timeouts/retries/breaker must be one implementation, not 9.
// WHY NOT   raw fetch/axios per client call: one forgotten timeout becomes a hung request thread,
//           one unbounded retry loop becomes a retry storm against a sick dependency.
// RULES     timeout is required, not optional (default deny); retry only retryable classes;
//           propagate traceparent + correlation headers; map remote errors to InfrastructureError.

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
