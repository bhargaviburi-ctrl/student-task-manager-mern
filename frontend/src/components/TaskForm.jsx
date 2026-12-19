import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";

const emptyForm = { title: "", description: "", priority: "Medium", dueDate: "" };

export default function TaskForm({ editingTask, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        priority: editingTask.priority || "Medium",
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : ""
      });
    } else {
      setForm(emptyForm);
    }
    setError("");
  }, [editingTask]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    if (form.title.trim().length < 2) {
      setError("Please enter a task title with at least 2 characters.");
      return;
    }
    setError("");
    setIsSubmitting(true);
    try {
      await onSave({ ...form, dueDate: form.dueDate || null });
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingTask ? "UPDATE YOUR PLAN" : "MAKE A PLAN"}</p>
          <h2>{editingTask ? "Edit task" : "Add a new task"}</h2>
        </div>
        {editingTask && <button type="button" className="icon-button" onClick={onCancel} aria-label="Cancel editing"><X size={18} /></button>}
      </div>
      <label>Task title *
        <input name="title" value={form.title} onChange={change} placeholder="e.g. Complete Java assignment" maxLength="100" required />
      </label>
      <label>Description
        <textarea name="description" value={form.description} onChange={change} placeholder="Add a few details..." rows="3" maxLength="500" />
      </label>
      <div className="form-row">
        <label>Priority
          <select name="priority" value={form.priority} onChange={change}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>
        <label>Due date
          <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
        </label>
      </div>
      {error && <p className="error-message" role="alert">{error}</p>}
      <div className="form-actions">
        {editingTask && <button type="button" className="button button-light" onClick={onCancel}>Cancel</button>}
        <button className="button button-primary" type="submit" disabled={isSubmitting}>
          {editingTask ? <Save size={17} /> : <Plus size={17} />}
          {editingTask ? "Save changes" : "Add task"}
        </button>
      </div>
    </form>
  );
}
