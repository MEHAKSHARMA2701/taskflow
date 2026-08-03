import { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import client from "../api/client";
import AppNavbar from "../components/AppNavbar";
import Particles from "../components/Particles";

const COLUMNS = [
  { id: "todo", label: "To Do", dot: "bg-slate-400" },
  { id: "in_progress", label: "In Progress", dot: "bg-amber-400" },
  { id: "done", label: "Done", dot: "bg-emerald-400" },
];

const PRIORITY_STYLES = {
  low: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  high: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300",
};

export default function Kanban() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    const response = await client.get("/tasks/");
    setTasks(response.data);
    setLoading(false);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  function tasksForColumn(status) {
    return tasks.filter((t) => t.status === status);
  }

  async function handleDragEnd(result) {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    const newStatus = destination.droppableId;
    const taskId = Number(draggableId);

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );

    await client.patch(`/tasks/${taskId}`, { status: newStatus });
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <AppNavbar />
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-brand-300/20 dark:bg-brand-700/10 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-300/20 dark:bg-purple-800/10 rounded-full blur-3xl animate-blob-delay pointer-events-none" />
      <Particles count={6} />

      <AppNavbar />

      <div className="relative max-w-5xl mx-auto px-6 py-8">
        <div className="mb-6 animate-fade-in-up">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Kanban Board</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Drag tasks between columns to update their status
          </p>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {COLUMNS.map((col, colIndex) => (
              <Droppable droppableId={col.id} key={col.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`rounded-2xl p-3 min-h-[400px] border-2 border-dashed transition-colors animate-fade-in-up ${
                      snapshot.isDraggingOver
                        ? "border-brand-400 bg-brand-50/50 dark:bg-brand-950/20"
                        : "border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50"
                    }`}
                    style={{ animationDelay: `${colIndex * 100}ms` }}
                  >
                    <div className="flex items-center justify-between px-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {col.label}
                        </h3>
                      </div>
                      <span className="text-xs font-medium bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                        {tasksForColumn(col.id).length}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {tasksForColumn(col.id).map((task, index) => (
                        <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white dark:bg-slate-800 rounded-xl p-3.5 border border-slate-200 dark:border-slate-700 transition-shadow ${
                                snapshot.isDragging
                                  ? "shadow-2xl shadow-brand-500/20 rotate-2 scale-105"
                                  : "shadow-[0_1px_3px_rgba(0,0,0,0.04),0_6px_16px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_12px_rgba(79,70,229,0.12),0_10px_24px_-6px_rgba(79,70,229,0.12)] hover:-translate-y-0.5"
                              }`}
                              style={provided.draggableProps.style}
                            >
                              <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mb-2">
                                {task.title}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {task.category && (
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                                    {task.category}
                                  </span>
                                )}
                                <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded-full ${PRIORITY_STYLES[task.priority]}`}>
                                  {task.priority}
                                </span>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            ))}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}