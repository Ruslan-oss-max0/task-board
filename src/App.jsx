import { useState } from "react";
import "./App.css";
import { Column } from "./Column";

function App() {
  const [tasks, setTasks] = useState([
    { name: "Read", status: "Todo", id: 0 },
    { name: "Write a song", status: "In Progress", id: 1 },
    { name: "Cook a diner", status: "Done", id: 3 },
  ]);

  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;

    setTasks([
      ...tasks,
      {
        name: input,
        status: "Todo",
        id: Date.now(),
      },
    ]);

    setInput("");
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleMove = (id, newStatus) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            status: newStatus,
          };
        }

        return task;
      }),
    );
  };

  return (
    <>
      <h1 className="app-title">Task Board</h1>
      <div className="add-task-bar">
        <input
          className="task-input"
          type="text"
          placeholder="Enter a task todo..."
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
        <button className="btn add-btn" onClick={() => handleAdd()}>
          Add
        </button>
      </div>
      <div className="task-container">
        <Column
          title="Todo"
          tasks={tasks.filter((task) => task.status === "Todo")}
          handleDelete={handleDelete}
          handleMove={handleMove}
        />
        <Column
          title="In Progress"
          tasks={tasks.filter((task) => task.status === "In Progress")}
          handleDelete={handleDelete}
          handleMove={handleMove}
        />
        <Column
          title="Done"
          tasks={tasks.filter((task) => task.status === "Done")}
          handleDelete={handleDelete}
          handleMove={handleMove}
        />
      </div>
    </>
  );
}

export default App;
