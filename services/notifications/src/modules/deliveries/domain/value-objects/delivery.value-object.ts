// services/notifications/src/modules/deliveries/domain/value-objects/delivery.value-object.ts
// WHAT      DeliveryId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Delivery and implement them.

export class DeliveryId {
  private constructor(readonly value: string) {}

  static of(value: string): DeliveryId {
    void value;
    throw new Error("TODO(you): implement DeliveryId.of validation");
  }
}
