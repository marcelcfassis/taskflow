import Fastify from "fastify";
import { registerDeliverableRoutes } from "./routes/deliverable-routes.js";

const app = Fastify();

registerDeliverableRoutes(app);

app.get("/health", async () => {
  return { status: "ok" };
});

await app.listen({ port: 3000 });
console.log("servidor rodando em http://localhost:3000");
