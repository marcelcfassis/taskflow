import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDeliverable } from "../api/deliverables";
import { deliverablesKey } from "./useDeliverables";

export function useCreateDeliverable() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDeliverable,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliverablesKey });
    },
  });
}
