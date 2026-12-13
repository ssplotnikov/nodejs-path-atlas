/** Response shape. Entities never leave the application layer (docs/04 §5). */
export interface OrderResponseDto {
  readonly orderId: string;
  readonly status: string;
  readonly replayed: boolean;
}
