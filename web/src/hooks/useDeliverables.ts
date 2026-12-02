import { useQuery } from "@tanstack/react-query";
import { fetchDeliverables } from "../api/deliverables";

export const deliverablesKey = ["deliverables"] as const;

export function useDeliverables() {
  return useQuery({
    queryKey: deliverablesKey,
    queryFn: fetchDeliverables,
  });
}
