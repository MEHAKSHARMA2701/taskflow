import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import client from "../api/client";
import AppNavbar from "../components/AppNavbar";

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

  const pieData = stats
    ? Object.entries(stats.by_priority).map(([priority, count]) => ({ name: priority, value: count }))
    : [];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <AppNavbar />

      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Dashboard</h1>

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 rounded-lg px-3 py-2 mb-4">
            {error}
          </p>
        )}

        {!stats && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl p-5 h-24 border border-slate-200 dark:border-slate-800" />
            ))}
          </div>
        )}

        {stats && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <StatCard value={stats.total} label="Total tasks" />
              <StatCard value={stats.completed} label="Completed" accent="text-emerald-600 dark:text-emerald-400" />
              <StatCard value={stats.pending} label="Pending" accent="text-amber-600 dark:text-amber-400" />
              <StatCard value={`${stats.completion_rate}%`} label="Completion rate" />
            </div>

            {stats.total > 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Tasks by priority</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={95} label>
                      {pieData.map((entry) => (
                        <Cell key={entry.name} fill={COLORS[entry.name]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="text-center py-16 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
                <p className="text-slate-400 dark:text-slate-500">Add some tasks to see your analytics.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({ value, label, accent = "text-brand-600 dark:text-brand-400" }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition-shadow">
      <p className={`text-3xl font-extrabold ${accent}`}>{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{label}</p>
    </div>
  );
}