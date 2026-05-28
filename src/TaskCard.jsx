import "./TaskCard.css";

export const TaskCard = ({ task, handleDelete, handleMove }) => {
  return (
    <div className="task-card-container">
      <h2 className="task-name">{task.name}</h2>
      <div className="task-buttons">
        <button
          className="btn-delete btn"
          onClick={() => handleDelete(task.id)}
        >
          Delete
        </button>
        {task.status === "Todo" && (
          <button
            className="btn-move btn"
            onClick={() => handleMove(task.id, "In Progress")}
          >
            In Progress
          </button>
        )}

        {task.status === "In Progress" && (
          <button
            className="btn-move btn"
            onClick={() => handleMove(task.id, "Done")}
          >
            Done
          </button>
        )}

        {task.status === "In Progress" && (
          <button
            className="btn-move btn"
            onClick={() => handleMove(task.id, "Todo")}
          >
            Todo
          </button>
        )}

        {task.status === "Done" && (
          <button
            className="btn-move btn"
            onClick={() => handleMove(task.id, "In Progress")}
          >
            In Progress
          </button>
        )}
      </div>
    </div>
  );
};
