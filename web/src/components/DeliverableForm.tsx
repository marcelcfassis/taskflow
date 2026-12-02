import { useState, type FormEvent } from "react";
import { useCreateDeliverable } from "../hooks/useCreateDeliverable";

export function DeliverableForm() {
  const [title, setTitle] = useState("");
  const createDeliverable = useCreateDeliverable();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createDeliverable.mutate(
      { title },
      {
        onSuccess: () => setTitle(""),
      },
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Título da entrega"
      />
      <button type="submit" disabled={createDeliverable.isPending}>
        {createDeliverable.isPending ? "Salvando..." : "Criar"}
      </button>
      {createDeliverable.isError && <p>Não foi possível criar a entrega.</p>}
    </form>
  );
}
