import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import client from "../api/client";
import "./Kanban.css";

const COLUMNS = [
  { id: "todo", label: "To Do" },
  { id: "in_progress", label: "In Progress" },
  { id: "done", label: "Done" },
];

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

    // Optimistically update UI first, then sync with backend.
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );

    await client.patch(`/tasks/${taskId}`, { status: newStatus });
  }

  if (loading) return <p className="empty-state">Loading board...</p>;

  return (
    <div className="kanban-page">
      <div className="tasks-header">
        <h1>Kanban Board</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <Link to="/tasks" className="nav-link-btn">List view</Link>
          <Link to="/dashboard" className="nav-link-btn">Dashboard</Link>
        </div>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="kanban-board">
          {COLUMNS.map((col) => (
            <Droppable droppableId={col.id} key={col.id}>
              {(provided, snapshot) => (
                <div
                  className={`kanban-column ${snapshot.isDraggingOver ? "drag-over" : ""}`}
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  <h3>{col.label} <span className="count">{tasksForColumn(col.id).length}</span></h3>

                  {tasksForColumn(col.id).map((task, index) => (
                    <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                      {(provided, snapshot) => (
                        <div
                          className={`kanban-card ${snapshot.isDragging ? "dragging" : ""}`}
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <p className="kanban-card-title">{task.title}</p>
                          <div className="kanban-card-meta">
                            {task.category && <span className="category-badge">{task.category}</span>}
                            <span className={`priority-badge priority-${task.priority}`}>
                              {task.priority}
                            </span>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}