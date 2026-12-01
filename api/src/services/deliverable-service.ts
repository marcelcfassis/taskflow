import { createDeliverable as insertDeliverable } from "../repositories/deliverable-repository.js";
import type { CreateDeliverableInput } from "../schemas/deliverable-schema.js";

export async function createDeliverable(input: CreateDeliverableInput) {
  return insertDeliverable(input.title, input.description);
}
