// services/tenancy/src/modules/subscriptions/api/controllers/subscriptions.controller.ts
//
// WHAT      SubscriptionController: POST /subscriptions entry point.
// WHY HERE  api/ is the transport layer: map DTO -> command, call ONE use-case, map result to presenter.
// WHY NOT   business rules here: untestable without HTTP and unreachable for consumers/CLI;
//           repos here: controllers never touch storage (ESLint bans ORM imports in api/).
// RULES     no entity in the response body, no transaction, no loop over repositories.
// TODO(you, step 18) inject the use-case, build presenter response, fix status codes (201 create).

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
