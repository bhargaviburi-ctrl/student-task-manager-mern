import { useCallback, useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, ClipboardList, Search, Sparkles } from "lucide-react";
import TaskForm from "./components/TaskForm.jsx";
import TaskCard from "./components/TaskCard.jsx";
import { getTasks, createTask, updateTask, deleteTask } from "./api/tasks.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getTasks();
      setTasks(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const counts = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((task) => task.status === "Pending").length,
    completed: tasks.filter((task) => task.status === "Completed").length
  }), [tasks]);

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesFilter = filter === "All" || task.status === filter;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  }), [tasks, filter, search]);

  async function saveTask(data) {
    if (editingTask) {
      const result = await updateTask(editingTask._id, data);
      setTasks((current) => current.map((task) => task._id === editingTask._id ? result.data : task));
      setEditingTask(null);
      setNotice("Task updated successfully.");
    } else {
      const result = await createTask(data);
      setTasks((current) => [result.data, ...current]);
      setNotice("Your new task has been added.");
    }
  }

  async function toggleTask(task) {
    try {
      const status = task.status === "Completed" ? "Pending" : "Completed";
      const result = await updateTask(task._id, { status });
      setTasks((current) => current.map((item) => item._id === task._id ? result.data : item));
      setNotice(status === "Completed" ? "Great work! Task completed." : "Task moved to pending.");
    } catch (err) { setError(err.message); }
  }

  async function removeTask(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task._id !== id));
      if (editingTask?._id === id) setEditingTask(null);
      setNotice("Task deleted.");
    } catch (err) { setError(err.message); }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon"><BookOpen size={20} /></span> StudySpace</a>
        <span className="topbar-note"><Sparkles size={15} /> Small steps, big progress</span>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow hero-eyebrow">YOUR PERSONAL STUDY PLANNER</p>
          <h1>Make room for<br /><span>what matters.</span></h1>
          <p className="hero-copy">Organize your assignments, stay on top of deadlines, and celebrate every little win.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle"><BookOpen size={54} strokeWidth={1.3} /></div>
          <span className="art-spark spark-one">✦</span><span className="art-spark spark-two">✧</span>
        </div>
      </section>

      <section className="stats-grid" aria-label="Task summary">
        <div className="stat-card"><span className="stat-icon lavender"><ClipboardList size={20} /></span><div><p>Total tasks</p><strong>{counts.total}</strong></div></div>
        <div className="stat-card"><span className="stat-icon peach"><BookOpen size={20} /></span><div><p>Pending</p><strong>{counts.pending}</strong></div></div>
        <div className="stat-card"><span className="stat-icon mint"><CheckCircle2 size={20} /></span><div><p>Completed</p><strong>{counts.completed}</strong></div></div>
      </section>

      <section className="workspace">
        <div className="list-panel">
          <div className="section-heading">
            <div><p className="eyebrow">STAY ON TRACK</p><h2>Your tasks</h2></div>
            <span className="task-count">{visibleTasks.length} shown</span>
          </div>
          <div className="toolbar">
            <div className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." aria-label="Search tasks" /></div>
            <div className="filter-tabs" role="group" aria-label="Filter tasks">
              {["All", "Pending", "Completed"].map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}
            </div>
          </div>
          {notice && <p className="notice" role="status">{notice}</p>}
          {error && <div className="error-banner" role="alert">{error} <button onClick={loadTasks}>Retry</button></div>}
          {loading ? <div className="empty-state">Loading your tasks...</div> :
            visibleTasks.length ? <div className="task-list">{visibleTasks.map((task) =>
              <TaskCard key={task._id} task={task} onToggle={toggleTask} onEdit={setEditingTask} onDelete={removeTask} />
            )}</div> :
            <div className="empty-state"><span>✦</span><h3>{tasks.length ? "No matching tasks" : "A fresh start!"}</h3><p>{tasks.length ? "Try another search or filter." : "Add your first task and make today count."}</p></div>
          }
        </div>
        <aside className="form-panel">
          <TaskForm editingTask={editingTask} onSave={saveTask} onCancel={() => setEditingTask(null)} />
          <div className="tip-card"><span>✦ A gentle reminder</span><p>You don't have to do everything at once. Just focus on the next small step.</p></div>
        </aside>
      </section>
      <footer>Made for focused days <span>·</span> Student Task Manager</footer>
    </main>
  );
}
