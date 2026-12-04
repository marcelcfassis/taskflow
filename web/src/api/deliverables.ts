import type { Deliverable, DeliverableStatus } from "../types/deliverable";

export interface CreateDeliverableBody {
  title: string;
  description?: string | null;
}

export async function fetchDeliverables(): Promise<Deliverable[]> {
  const response = await fetch("/api/deliverables");
  if (!response.ok) {
    throw new Error(`Falha ao listar entregas: ${response.status}`);
  }
  return (await response.json()) as Deliverable[];
}

export async function createDeliverable(
  body: CreateDeliverableBody,
): Promise<Deliverable> {
  const response = await fetch("/api/deliverables", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Falha ao criar entrega: ${response.status}`);
  }
  return (await response.json()) as Deliverable;
}

export async function updateDeliverableStatus(
  id: string,
  status: DeliverableStatus,
): Promise<Deliverable> {
  const response = await fetch(`/api/deliverables/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    throw new Error(`Falha ao atualizar status: ${response.status}`);
  }
  return (await response.json()) as Deliverable;
}
