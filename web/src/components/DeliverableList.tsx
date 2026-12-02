import { useDeliverables } from "../hooks/useDeliverables";

export function DeliverableList() {
  const { data, isPending, isError, error } = useDeliverables();

  if (isPending) return <p>Carregando....</p>;
  if (isError) return <p>Error: {error.message} </p>;

  return (
    <ul>
      {data.map((item) => (
        <li key={item.id}>
          {item.title} {item.status}
        </li>
      ))}
    </ul>
  );
}
