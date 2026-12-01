import type { Deliverable } from '../types/deliverable'

export async function fetchDeliverables(): Promise<Deliverable[]> {
  const response = await fetch('/api/deliverables')
  if (!response.ok) {
    throw new Error(`Falha ao listar entregas: ${response.status}`)
  }
  return (await response.json()) as Deliverable[]
}
