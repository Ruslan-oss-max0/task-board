import { TaskCard } from "./TaskCard";
import "./Column.css";

export const Column = ({ tasks, title, handleDelete, handleMove }) => {
  if (tasks.length === 0) {
    return null;
  }

  return (
    <div
      className={
        title === "Todo"
          ? "column todo"
          : title === "In Progress"
            ? "column in-progress"
            : "column done"
      }
    >
      <h4>
        {title} <span className="task-counter">({tasks.length})</span>
      </h4>
      {tasks.map((task) => (
        <TaskCard
          task={task}
          key={task.id}
          handleDelete={handleDelete}
          handleMove={handleMove}
        />
      ))}
    </div>
  );
};
