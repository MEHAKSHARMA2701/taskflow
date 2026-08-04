import { useEffect, useState } from "react";
import client from "../api/client";
import AppNavbar from "../components/AppNavbar";
import { TaskSkeletonList } from "../components/Skeleton";
import Particles from "../components/Particles";
import TiltCard from "../components/TiltCard";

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
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-300/20 dark:bg-brand-700/10 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-300/20 dark:bg-indigo-800/10 rounded-full blur-3xl animate-blob-delay pointer-events-none" />
      <Particles count={6} />

      <AppNavbar />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="mb-6 animate-fade-in-up">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">My Tasks</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"} matching your filters
          </p>
        </div>

        {/* Add task form with gradient border */}
        <div
          className="relative p-[1.5px] rounded-2xl bg-gradient-to-r from-brand-300 via-purple-300 to-indigo-300 dark:from-brand-700 dark:via-purple-700 dark:to-indigo-700 mb-6 animate-fade-in-up shadow-lg shadow-brand-100/50 dark:shadow-none"
          style={{ animationDelay: "0.1s" }}
        >
          <form
            onSubmit={handleAddTask}
            className="bg-white dark:bg-slate-900 rounded-2xl p-3 sm:p-4 flex flex-wrap gap-2"
          >
            <input
              type="text"
              placeholder="New task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-[2] min-w-[140px] px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="flex-1 min-w-[110px] px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="flex-1 min-w-[130px] px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="flex-1 min-w-[100px] px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button
              type="submit"
              className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all hover:-translate-y-0.5 shadow-sm shadow-brand-600/20"
            >
              Add
            </button>
          </form>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap gap-2 mb-6">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[130px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <input
            type="text"
            placeholder="Filter category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="flex-1 min-w-[130px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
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
            {tasks.map((task, index) => (
              <TiltCard
                key={task.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <li
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 sm:px-4 py-3 sm:py-3.5 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_20px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-[0_4px_12px_rgba(79,70,229,0.15),0_12px_28px_-6px_rgba(79,70,229,0.15)] transition-all duration-200"
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task)}
                    className="w-4.5 h-4.5 accent-brand-600 cursor-pointer"
                  />
                  <span
                    className={`flex-1 min-w-[120px] text-sm ${
                      task.completed
                        ? "line-through text-slate-400 dark:text-slate-600"
                        : "text-slate-800 dark:text-slate-100"
                    }`}
                  >
                    {task.title}
                  </span>
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto justify-end sm:justify-start">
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
                  </div>
                </li>
              </TiltCard>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}