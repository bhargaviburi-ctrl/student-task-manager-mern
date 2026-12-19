import { CalendarDays, Check, Pencil, Trash2 } from "lucide-react";

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const dueDate = typeof task.dueDate === "string" ? task.dueDate.slice(0, 10) : "";
  const dueParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dueDate);
  const dueValue = dueParts
    ? new Date(Number(dueParts[1]), Number(dueParts[2]) - 1, Number(dueParts[3]))
    : null;
  const validDue = dueValue &&
    dueParts &&
    dueValue.getFullYear() === Number(dueParts[1]) &&
    dueValue.getMonth() === Number(dueParts[2]) - 1 &&
    dueValue.getDate() === Number(dueParts[3]);
  const due = validDue
    ? dueValue.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
    : "No due date";
  const priority = typeof task.priority === "string" && task.priority ? task.priority : "Medium";

  return (
    <article className={`task-card ${task.status === "Completed" ? "is-completed" : ""}`}>
      <button
        className={`complete-button ${task.status === "Completed" ? "checked" : ""}`}
        onClick={() => onToggle(task)}
        aria-label={task.status === "Completed" ? "Mark as pending" : "Mark as completed"}
      >
        {task.status === "Completed" && <Check size={15} />}
      </button>
      <div className="task-content">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`priority priority-${priority.toLowerCase()}`}>{priority}</span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span><CalendarDays size={14} /> {due}</span>
          <span className={`status ${task.status === "Completed" ? "status-done" : ""}`}>{task.status}</span>
        </div>
      </div>
      <div className="task-actions">
        <button className="icon-button" onClick={() => onEdit(task)} aria-label="Edit task"><Pencil size={16} /></button>
        <button className="icon-button delete-button" onClick={() => onDelete(task._id)} aria-label="Delete task"><Trash2 size={16} /></button>
      </div>
    </article>
  );
}
