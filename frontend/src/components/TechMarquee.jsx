const TECH = ["FastAPI", "React", "Tailwind CSS", "SQLAlchemy", "JWT Auth", "Recharts", "Vite", "Python", "PostgreSQL", "Docker"];

export default function TechMarquee() {
  const items = [...TECH, ...TECH];

  return (
    <div className="relative overflow-hidden border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 py-4">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {items.map((tech, i) => (
          <span
            key={i}
            className="text-sm font-semibold text-slate-400 dark:text-slate-600 tracking-wide"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}