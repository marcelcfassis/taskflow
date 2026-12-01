import type { FastifyInstance } from "fastify";
import {
  postDeliverable,
  getDeliverables,
} from "../controllers/deliverable-controller.js";

export function registerDeliverableRoutes(app: FastifyInstance) {
  app.post("/deliverables", postDeliverable);
  app.get("/deliverables", getDeliverables);
}
