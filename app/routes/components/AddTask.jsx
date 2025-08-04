import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../../features/tasksSlice";

export default function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    dispatch(addTask(description));
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border px-3 py-1 rounded w-full"
        placeholder="Add a new task"
      />
      <button className="bg-blue-500 text-white px-4 py-1 rounded">Add</button>
    </form>
  );
}
