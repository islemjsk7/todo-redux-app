import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/taskSlice";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!description.trim()) return;
    dispatch(addTask(description));
    setDescription("");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add a task..."
      />
      <button className="add-btn" onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTask;