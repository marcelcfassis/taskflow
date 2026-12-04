import { z } from "zod";

export const createDeliverableSchema = z.object({
  title: z.string().trim().min(1).max(255),
  description: z.string().trim().nullable().default(null),
});

export type CreateDeliverableInput = z.infer<typeof createDeliverableSchema>;

export const deliverableIdParamsSchema = z.object({
  id: z.uuid(),
});

export const updateStatusSchema = z.object({
  status: z.enum(["todo", "doing", "done"]),
});

export type UpdateStatusInput = z.infer<typeof updateStatusSchema>;
