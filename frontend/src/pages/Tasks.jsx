import { useEffect, useState } from "react";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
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

    await client.post("/tasks/", { title, priority });
    setTitle("");
    setPriority("medium");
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

  if (loading) return <p style={{ textAlign: "center", marginTop: 60 }}>Loading tasks...</p>;

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>My Tasks</h1>
        <button onClick={logout}>Log out</button>
      </div>

      <form onSubmit={handleAddTask} style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="New task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: 8 }}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {tasks.length === 0 && <p>No tasks yet — add one above.</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 0",
              borderBottom: "1px solid #ddd",
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(task)}
            />
            <span
              style={{
                flex: 1,
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "#888" : "inherit",
              }}
            >
              {task.title}
            </span>
            <span style={{ fontSize: 12, color: "#666" }}>{task.priority}</span>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}