export type DeliverableStatus = "todo" | "doing" | "done";

export interface Deliverable {
  id: string;
  title: string;
  description: string | null;
  status: DeliverableStatus;
  crated_at: string;
  updated_at: string;
}
