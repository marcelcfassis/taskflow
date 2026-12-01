import type { FastifyInstance } from "fastify";
import { postDeliverable } from "../controllers/deliverable-controller.js";

export function registerDeliverableRoutes(app: FastifyInstance) {
  app.post("/deliverables", postDeliverable);
}
