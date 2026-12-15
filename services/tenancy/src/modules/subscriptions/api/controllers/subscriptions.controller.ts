import { Body, Controller, HttpCode, Post } from "@nestjs/common";

import type { CreateSubscriptionRequestDto } from "../dto/create-subscription.request.js";

/**
 * Thin by contract: map DTO -> command, call exactly one use-case, map the result. No rules, no
 * transactions, no repository. If an if-statement about the business appears here, wrong layer.
 * TODO(you, step 18): inject the use-case; return a presenter-built response, never an entity.
 */
@Controller("subscriptions")
export class SubscriptionController {
  @Post()
  @HttpCode(201)
  create(@Body() dto: CreateSubscriptionRequestDto): Promise<unknown> {
    void dto;
    return Promise.reject(new Error("TODO(you, step 18): wire use-case into SubscriptionController.create"));
  }
}
