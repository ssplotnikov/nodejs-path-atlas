import { Body, Controller, HttpCode, Post } from '@nestjs/common';

import { PlaceOrderUseCase } from '../../application/use-cases/place-order.use-case.js';

import type { CreateOrderRequestDto } from '../dto/create-order.request.js';
import type { OrderResponseDto } from '../dto/order.response.js';

/**
 * Thin by contract: map DTO -> command, call exactly one use-case, map the result. No rules, no
 * transactions, no repository. If this file grows an `if` about the business, it is in the wrong layer.
 */
@Controller('orders')
export class OrdersController {
  constructor(private readonly placeOrder: PlaceOrderUseCase) {}

  @Post()
  @HttpCode(201)
  async create(@Body() dto: CreateOrderRequestDto): Promise<OrderResponseDto> {
    const result = await this.placeOrder.execute({
      idempotencyKey: dto.idempotencyKey,
      buyerId: dto.buyerId,
      lines: dto.lines,
    });

    return { orderId: result.orderId, status: result.status, replayed: result.replayed };
  }
}
