import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

export default function App() {
  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">📝 To-Do App with Redux</h1>
      <AddTask />
      <ListTask />
    </main>
  );
}
