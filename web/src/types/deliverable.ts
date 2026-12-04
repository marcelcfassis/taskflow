export type DeliverableStatus = "todo" | "doing" | "done";

export interface Deliverable {
  id: string;
  title: string;
  description: string | null;
  status: DeliverableStatus;
  created_at: string;
  updated_at: string;
}
