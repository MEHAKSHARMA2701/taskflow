import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import client from "../api/client";
import "./Dashboard.css";

const COLORS = { low: "#3b82f6", medium: "#f59e0b", high: "#ef4444" };

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    client
      .get("/tasks/stats")
      .then((res) => setStats(res.data))
      .catch(() => setError("Could not load stats."));
  }, []);

  if (error) return <p className="empty-state">{error}</p>;
  if (!stats) return <p className="empty-state">Loading dashboard...</p>;

  const pieData = Object.entries(stats.by_priority).map(([priority, count]) => ({
    name: priority,
    value: count,
  }));

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <h1>Dashboard</h1>
        <Link to="/tasks" className="nav-link-btn">Back to tasks</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-number">{stats.total}</span>
          <span className="stat-label">Total tasks</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{stats.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{stats.completion_rate}%</span>
          <span className="stat-label">Completion rate</span>
        </div>
      </div>

      {stats.total > 0 && (
        <div className="chart-card">
          <h3>Tasks by priority</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90} label>
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}