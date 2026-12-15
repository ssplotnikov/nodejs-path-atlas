// OTel SDK init + span/metric helpers. Init MUST run before the Nest app is created.
//
// TODO(you):
//  - [ ] initTelemetry(serviceName, endpoint): traces + metrics exporters
//  - [ ] withSpan(name, fn) helper; span name pattern: "<service>.<operation>"
//  - [ ] W3C traceparent propagation over HTTP and broker headers
//  - [ ] bounded metric labels (no tenantId/userId as labels)

export interface TelemetryOptions {
  readonly serviceName: string;
  readonly otlpEndpoint: string;
  readonly sampleRatio: number;
}

export function initTelemetry(options: TelemetryOptions): void {
  void options;
  throw new Error('TODO(you): implement initTelemetry');
}

export function spanName(service: string, operation: string): string {
  void service;
  void operation;
  throw new Error('TODO(you): implement spanName');
}
