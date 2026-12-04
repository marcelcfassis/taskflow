import type { FastifyInstance } from "fastify";
import {
  postDeliverable,
  getDeliverables,
  patchDeliverableStatus,
} from "../controllers/deliverable-controller.js";

export function registerDeliverableRoutes(app: FastifyInstance) {
  app.post("/deliverables", postDeliverable);
  app.get("/deliverables", getDeliverables);
  app.patch("/deliverables/:id/status", patchDeliverableStatus);
}
