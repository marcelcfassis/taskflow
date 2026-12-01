export type DeliverableStatus = 'todo' | 'doing' | 'done'

// Contract returned by GET /deliverables. Dates arrive as ISO strings over JSON.
export interface Deliverable {
  id: string
  title: string
  description: string | null
  status: DeliverableStatus
  created_at: string
  updated_at: string
}
