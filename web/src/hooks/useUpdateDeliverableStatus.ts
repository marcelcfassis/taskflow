import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateDeliverableStatus } from "../api/deliverables";
import type { DeliverableStatus } from "../types/deliverable";
import { deliverablesKey } from "./useDeliverables";

export function useUpdateDeliverableStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: DeliverableStatus }) =>
      updateDeliverableStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliverablesKey });
    },
  });
}
