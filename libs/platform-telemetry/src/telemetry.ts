// libs/platform-telemetry/src/telemetry.ts
//
// WHAT      initTelemetry() + spanName(): OTel bootstrap and naming convention.
// WHY HERE  telemetry init must be identical everywhere and run BEFORE the app is created.
// WHY NOT   per-service OTel setup: sampling/exporters drift and boot spans get lost.
// RULES     init before NestFactory.create; span names "<service>.<operation>"; bounded metric labels
//           (never tenantId/userId as labels — cardinality explosion).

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
