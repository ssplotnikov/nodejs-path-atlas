// libs/platform-postgres — public surface.
//
// TODO(you, stage stage 2): Connection/pool, Unit of Work / transaction manager, outbox table adapter, migration runner glue.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export {};
