import { DeliverableForm } from "./components/DeliverableForm";
import { DeliverableList } from "./components/DeliverableList";

export default function App() {
  return (
    <main>
      <h1>TaskFlow</h1>
      <DeliverableForm />
      <DeliverableList />
    </main>
  );
}
