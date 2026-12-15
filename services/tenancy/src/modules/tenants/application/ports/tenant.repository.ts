// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Tenant } from "../../domain/entities/tenant.js";

export const TENANTS_REPOSITORY = Symbol("TENANTS_REPOSITORY");

export interface TenantRepository {
  findById(id: string): Promise<Tenant | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Tenant): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Tenant): Promise<number>;
}
