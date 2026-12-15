// services/catalog/src/modules/products/infrastructure/persistence/postgres-product.repository.ts
//
// WHAT      Postgres adapter implementing ProductRepository: SQL, row<->domain mapper, tenant filter.
// WHY HERE  infrastructure/ is the only layer allowed to touch ORM/DB/platform libs (docs/04 §3).
// WHY NOT   SQL in the use-case or entity: leaks storage into orchestration and domain, kills portability
//           and fake-port unit tests.
// FAILURE   missing tenant filter (silent cross-tenant leak), version mismatch ignored (lost update),
//           write outside the caller tx (partial write), N+1 on list queries.
// TODO(you) row mapper (both directions tested), tenant filter, optimistic version check, bind in module.

import { Injectable } from "@nestjs/common";

import type { ProductRepository } from "../../application/ports/product.repository.js";
import type { Product } from "../../domain/entities/product.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Product appears here, that rule belongs in domain/.
 * TODO(you): bind in products.module.ts: { provide: PRODUCTS_REPOSITORY, useClass: PostgresProductRepository }
 */
@Injectable()
export class PostgresProductRepository implements ProductRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Product | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresProductRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Product): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresProductRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Product): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresProductRepository.update"));
  }
}
