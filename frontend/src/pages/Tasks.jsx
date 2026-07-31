import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";
import "./Tasks.css";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterCompleted, setFilterCompleted] = useState("");
  const [sortBy, setSortBy] = useState("created_at");
  const [order, setOrder] = useState("desc");

  const { logout } = useAuth();

  async function loadTasks() {
    setLoading(true);
    try {
      const params = { sort_by: sortBy, order };
      if (search) params.search = search;
      if (filterCategory) params.category = filterCategory;
      if (filterCompleted) params.completed = filterCompleted === "true";

      const response = await client.get("/tasks/", { params });
      setTasks(response.data);
    } catch (err) {
      setError("Could not load tasks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, filterCategory, filterCompleted, sortBy, order]);

  async function handleAddTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const payload = { title, priority };
    if (dueDate) payload.due_date = new Date(dueDate).toISOString();
    if (category.trim()) payload.category = category.trim();

    await client.post("/tasks/", payload);
    setTitle("");
    setPriority("medium");
    setDueDate("");
    setCategory("");
    loadTasks();
  }

  async function toggleComplete(task) {
    await client.patch(`/tasks/${task.id}`, { completed: !task.completed });
    loadTasks();
  }

  async function deleteTask(taskId) {
    await client.delete(`/tasks/${taskId}`);
    loadTasks();
  }

  function formatDueDate(dueDateStr) {
    if (!dueDateStr) return null;
    return new Date(dueDateStr).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <h1>My Tasks</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <Link to="/board" className="nav-link-btn">Board</Link>
          <Link to="/dashboard" className="nav-link-btn">Dashboard</Link>
          <button className="logout-btn" onClick={logout}>Log out</button>
        </div>
      </div>

      <form onSubmit={handleAddTask} className="add-task-form">
        <input
          type="text"
          placeholder="New task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category (optional)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by category"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        />
        <select value={filterCompleted} onChange={(e) => setFilterCompleted(e.target.value)}>
          <option value="">All</option>
          <option value="false">Pending</option>
          <option value="true">Completed</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="created_at">Sort: Created</option>
          <option value="due_date">Sort: Due date</option>
          <option value="priority">Sort: Priority</option>
          <option value="title">Sort: Title</option>
        </select>
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      {error && <p className="auth-error">{error}</p>}
      {loading && <p className="empty-state">Loading tasks...</p>}
      {!loading && tasks.length === 0 && <p className="empty-state">No tasks match your filters.</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task)} />
            <span className={`task-title ${task.completed ? "completed" : ""}`}>{task.title}</span>
            {task.category && <span className="category-badge">{task.category}</span>}
            {task.due_date && <span className="task-due-date">{formatDueDate(task.due_date)}</span>}
            <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}