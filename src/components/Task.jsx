import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../store/taskSlice";

function Task({ task }) {
  const dispatch = useDispatch();

  const handleEdit = () => {
    const newText = prompt("Edit task", task.description);
    if (newText) {
      dispatch(editTask({ id: task.id, description: newText }));
    }
  };

  return (
    <div className="task">
      <span className={task.isDone ? "done" : ""}>
        {task.description}
      </span>

      <div>
        <button
          className="toggle-btn"
          onClick={() => dispatch(toggleTask(task.id))}
        >
          ✔
        </button>

        <button className="edit-btn" onClick={handleEdit}>
          ✏️
        </button>
      </div>
    </div>
  );
}

export default Task;