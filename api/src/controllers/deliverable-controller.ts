import type { FastifyReply, FastifyRequest } from "fastify";
import {
  createDeliverableSchema,
  deliverableIdParamsSchema,
  updateStatusSchema,
} from "../schemas/deliverable-schema.js";
import {
  createDeliverable,
  listDeliverables,
  updateDeliverableStatus,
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

export async function patchDeliverableStatus(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const params = deliverableIdParamsSchema.safeParse(request.params);
  const body = updateStatusSchema.safeParse(request.body);

  if (!params.success || !body.success) {
    const issues = [
      ...(params.success ? [] : params.error.issues),
      ...(body.success ? [] : body.error.issues),
    ];
    return reply.code(400).send({ error: "validation_error", issues });
  }

  const deliverable = await updateDeliverableStatus(params.data.id, body.data);
  if (!deliverable) {
    return reply.code(404).send({ error: "not_found" });
  }

  return reply.code(200).send(deliverable);
}
