import { useEffect, useState } from "react";
import client from "../api/client";
import AppNavbar from "../components/AppNavbar";
import { TaskSkeletonList } from "../components/Skeleton";

const PRIORITY_STYLES = {
  low: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  high: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300",
};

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

  async function loadTasks() {
    setLoading(true);
    try {
      const params = { sort_by: sortBy, order };
      if (search) params.search = search;
      if (filterCategory) params.category = filterCategory;
      if (filterCompleted) params.completed = filterCompleted === "true";

      const response = await client.get("/tasks/", { params });
      setTasks(response.data);
      setError("");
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
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t))
    );
    await client.patch(`/tasks/${task.id}`, { completed: !task.completed });
  }

  async function deleteTask(taskId) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    await client.delete(`/tasks/${taskId}`);
  }

  function formatDueDate(dueDateStr) {
    if (!dueDateStr) return null;
    return new Date(dueDateStr).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <AppNavbar />

      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Tasks</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"} matching your filters
          </p>
        </div>

        {/* Add task form */}
        <form
          onSubmit={handleAddTask}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm mb-6 flex flex-wrap gap-2"
        >
          <input
            type="text"
            placeholder="New task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-[2] min-w-[160px] px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 min-w-[120px] px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="flex-1 min-w-[140px] px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="flex-1 min-w-[110px] px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            type="submit"
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all hover:-translate-y-0.5 shadow-sm shadow-brand-600/20"
          >
            Add
          </button>
        </form>

        {/* Toolbar */}
        <div className="flex flex-wrap gap-2 mb-6">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[140px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <input
            type="text"
            placeholder="Filter category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="flex-1 min-w-[140px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <select
            value={filterCompleted}
            onChange={(e) => setFilterCompleted(e.target.value)}
            className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="">All</option>
            <option value="false">Pending</option>
            <option value="true">Completed</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="created_at">Sort: Created</option>
            <option value="due_date">Sort: Due date</option>
            <option value="priority">Sort: Priority</option>
            <option value="title">Sort: Title</option>
          </select>
          <select
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 rounded-lg px-3 py-2 mb-4">
            {error}
          </p>
        )}

        {loading && <TaskSkeletonList count={4} />}

        {!loading && tasks.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
            <p className="text-slate-400 dark:text-slate-500">No tasks match your filters.</p>
          </div>
        )}

        {!loading && tasks.length > 0 && (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 flex items-center gap-3 hover:shadow-md hover:border-brand-200 dark:hover:border-brand-800 transition-all"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task)}
                  className="w-4.5 h-4.5 accent-brand-600 cursor-pointer"
                />
                <span
                  className={`flex-1 text-sm ${
                    task.completed
                      ? "line-through text-slate-400 dark:text-slate-600"
                      : "text-slate-800 dark:text-slate-100"
                  }`}
                >
                  {task.title}
                </span>
                {task.category && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {task.category}
                  </span>
                )}
                {task.due_date && (
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    {formatDueDate(task.due_date)}
                  </span>
                )}
                <span className={`text-xs font-semibold uppercase px-2.5 py-1 rounded-full ${PRIORITY_STYLES[task.priority]}`}>
                  {task.priority}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 px-2 py-1 rounded-md text-sm transition"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}