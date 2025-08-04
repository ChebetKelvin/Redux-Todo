import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../../features/tasksSlice";
import Task from "./Task";

export default function ListTask() {
  const { items, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks =
    filter === "done"
      ? items.filter((task) => task.isDone)
      : filter === "not"
        ? items.filter((task) => !task.isDone)
        : items;

  return (
    <div className="w-full">
      <div className="flex gap-2 mb-4">
        <button onClick={() => dispatch(setFilter("all"))} className="btn">
          All
        </button>
        <button onClick={() => dispatch(setFilter("done"))} className="btn">
          Done
        </button>
        <button onClick={() => dispatch(setFilter("not"))} className="btn">
          Not Done
        </button>
      </div>
      <ul className="space-y-2">
        {filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
