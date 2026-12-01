import { pool } from "./db.js";
import { createDeliverableSchema } from "./schemas/deliverable-schema.js";
import { createDeliverable } from "./services/deliverable-service.js";

const input = createDeliverableSchema.parse({ title: "Via service" });
const deliverable = await createDeliverable(input);
console.log(deliverable);
await pool.end();
