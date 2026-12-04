import { useDeliverables } from "../hooks/useDeliverables";
import { useUpdateDeliverableStatus } from "../hooks/useUpdateDeliverableStatus";
import type { DeliverableStatus } from "../types/deliverable";

const STATUSES: DeliverableStatus[] = ["todo", "doing", "done"];

export function DeliverableList() {
  const updateStatus = useUpdateDeliverableStatus();
  const { data, isPending, isError, error } = useDeliverables();

  if (isPending) return <p>Carregando....</p>;
  if (isError) return <p>Error: {error.message} </p>;

  return (
    <>
      {updateStatus.isError && <p>Não foi possível atualizar o status.</p>}

      <ul>
        {data.map((item) => (
          <li key={item.id}>
            {item.title}{" "}
            <select
              value={item.status}
              disabled={updateStatus.isPending}
              onChange={(event) =>
                updateStatus.mutate({
                  id: item.id,
                  status: event.target.value as DeliverableStatus,
                })
              }
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </li>
        ))}
      </ul>
    </>
  );
}
