import type { FastifyReply, FastifyRequest } from "fastify";
import { createDeliverableSchema } from "../schemas/deliverable-schema.js";
import {
  createDeliverable,
  listDeliverables,
} from "../services/deliverable-service.js";

export async function postDeliverable(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const parsed = createDeliverableSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply
      .code(400)
      .send({ error: "validation_error", issues: parsed.error.issues });
  }

  const deliverable = await createDeliverable(parsed.data);
  return reply.code(201).send(deliverable);
}

export async function getDeliverables(
  _request: FastifyRequest,
  reply: FastifyReply,
) {
  const deliverables = await listDeliverables();
  return reply.code(200).send(deliverables);
}
