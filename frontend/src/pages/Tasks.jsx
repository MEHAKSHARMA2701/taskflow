import { useEffect, useState } from "react";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";
import "./Tasks.css";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { logout } = useAuth();

  async function loadTasks() {
    try {
      const response = await client.get("/tasks/");
      setTasks(response.data);
    } catch (err) {
      setError("Could not load tasks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleAddTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const payload = { title, priority };
    if (dueDate) {
      payload.due_date = new Date(dueDate).toISOString();
    }

    await client.post("/tasks/", payload);
    setTitle("");
    setPriority("medium");
    setDueDate("");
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
    const date = new Date(dueDateStr);
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  if (loading) return <p className="empty-state">Loading tasks...</p>;

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <h1>My Tasks</h1>
        <button className="logout-btn" onClick={logout}>Log out</button>
      </div>

      <form onSubmit={handleAddTask} className="add-task-form">
        <input
          type="text"
          placeholder="New task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add</button>
      </form>

      {error && <p className="auth-error">{error}</p>}

      {tasks.length === 0 && <p className="empty-state">No tasks yet — add one above.</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(task)}
            />
            <span className={`task-title ${task.completed ? "completed" : ""}`}>
              {task.title}
            </span>
            {task.due_date && (
              <span className="task-due-date">{formatDueDate(task.due_date)}</span>
            )}
            <span className={`priority-badge priority-${task.priority}`}>
              {task.priority}
            </span>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}