// services/payments/src/modules/payments/infrastructure/persistence/postgres-payment.repository.ts
//
// WHAT      Postgres adapter implementing PaymentRepository: SQL, row<->domain mapper, tenant filter.
// WHY HERE  infrastructure/ is the only layer allowed to touch ORM/DB/platform libs (docs/04 §3).
// WHY NOT   SQL in the use-case or entity: leaks storage into orchestration and domain, kills portability
//           and fake-port unit tests.
// FAILURE   missing tenant filter (silent cross-tenant leak), version mismatch ignored (lost update),
//           write outside the caller tx (partial write), N+1 on list queries.
// TODO(you) row mapper (both directions tested), tenant filter, optimistic version check, bind in module.

import { Injectable } from "@nestjs/common";

import type { PaymentRepository } from "../../application/ports/payment.repository.js";
import type { Payment } from "../../domain/entities/payment.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Payment appears here, that rule belongs in domain/.
 * TODO(you): bind in payments.module.ts: { provide: PAYMENTS_REPOSITORY, useClass: PostgresPaymentRepository }
 */
@Injectable()
export class PostgresPaymentRepository implements PaymentRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Payment | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresPaymentRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Payment): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresPaymentRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Payment): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresPaymentRepository.update"));
  }
}
