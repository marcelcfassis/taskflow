import {
  createDeliverable as insertDeliverable,
  listDeliverables as selectDeliverables,
  updateDeliverableStatus as setDeliverableStatus,
} from "../repositories/deliverable-repository.js";
import type {
  CreateDeliverableInput,
  UpdateStatusInput,
} from "../schemas/deliverable-schema.js";

export async function createDeliverable(input: CreateDeliverableInput) {
  return insertDeliverable(input.title, input.description);
}

export async function listDeliverables() {
  return selectDeliverables();
}

export async function updateDeliverableStatus(
  id: string,
  input: UpdateStatusInput,
) {
  return setDeliverableStatus(id, input.status);
}
