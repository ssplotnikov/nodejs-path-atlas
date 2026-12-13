// Domain errors carry meaning, not transport. The edge maps them to problem+json (docs/04 §5);
// nothing inside domain/ knows what a status code is.
export class DomainError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'DomainError';
  }
}
