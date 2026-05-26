import { useDispatch } from "react-redux";
import { setFilter } from "./store/taskSlice";

import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h1>📝 Todo App</h1>

      <AddTask />

      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <button className="filter-btn" onClick={() => dispatch(setFilter("all"))}>All</button>
        <button className="filter-btn" onClick={() => dispatch(setFilter("done"))}>Done</button>
        <button className="filter-btn" onClick={() => dispatch(setFilter("notDone"))}>Not Done</button>
      </div>

      <ListTask />
    </div>
  );
}

export default App;