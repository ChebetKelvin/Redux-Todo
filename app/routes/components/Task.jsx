import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../../features/tasksSlice";
import { useState } from "react";

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);

  const handleEdit = () => {
    dispatch(editTask({ id: task.id, description: newDescription }));
    setIsEditing(false);
  };

  return (
    <li className="flex justify-between items-center p-2 border rounded">
      {isEditing ? (
        <input
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          className="flex-1 mr-2 border px-2 py-1 rounded"
        />
      ) : (
        <span
          className={`flex-1 cursor-pointer ${
            task.isDone ? "line-through text-gray-400" : ""
          }`}
          onClick={() => dispatch(toggleTask(task.id))}
        >
          {task.description}
        </span>
      )}

      {isEditing ? (
        <button onClick={handleEdit} className="text-green-500 ml-2">
          ✅
        </button>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className="text-blue-500 ml-2"
        >
          ✏️
        </button>
      )}
    </li>
  );
}
