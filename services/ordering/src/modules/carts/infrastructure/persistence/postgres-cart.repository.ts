// services/ordering/src/modules/carts/infrastructure/persistence/postgres-cart.repository.ts
//
// WHAT      Postgres adapter implementing CartRepository: SQL, row<->domain mapper, tenant filter.
// WHY HERE  infrastructure/ is the only layer allowed to touch ORM/DB/platform libs (docs/04 §3).
// WHY NOT   SQL in the use-case or entity: leaks storage into orchestration and domain, kills portability
//           and fake-port unit tests.
// FAILURE   missing tenant filter (silent cross-tenant leak), version mismatch ignored (lost update),
//           write outside the caller tx (partial write), N+1 on list queries.
// TODO(you) row mapper (both directions tested), tenant filter, optimistic version check, bind in module.

import { Injectable } from "@nestjs/common";

import type { CartRepository } from "../../application/ports/cart.repository.js";
import type { Cart } from "../../domain/entities/cart.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Cart appears here, that rule belongs in domain/.
 * TODO(you): bind in carts.module.ts: { provide: CARTS_REPOSITORY, useClass: PostgresCartRepository }
 */
@Injectable()
export class PostgresCartRepository implements CartRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Cart | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresCartRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Cart): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresCartRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Cart): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresCartRepository.update"));
  }
}
