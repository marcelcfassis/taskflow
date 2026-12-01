import {
  createDeliverable as insertDeliverable,
  listDeliverables as selectDeliverables,
} from "../repositories/deliverable-repository.js";
import type { CreateDeliverableInput } from "../schemas/deliverable-schema.js";

export async function createDeliverable(input: CreateDeliverableInput) {
  return insertDeliverable(input.title, input.description);
}

export async function listDeliverables() {
  return selectDeliverables();
}
