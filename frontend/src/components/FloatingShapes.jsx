export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-24 left-[10%] w-14 h-14 rounded-2xl border-2 border-brand-400/40 dark:border-brand-500/40 animate-float-1" />
      <div className="absolute top-40 right-[15%] w-10 h-10 rounded-full border-2 border-purple-400/40 dark:border-purple-500/40 animate-float-2" />
      <div className="absolute bottom-32 left-[20%] w-8 h-8 rounded-lg bg-indigo-400/20 dark:bg-indigo-500/20 animate-float-3" />
      <div className="absolute top-60 left-[45%] w-6 h-6 rounded-full bg-brand-500/30 animate-float-2" />
      <div className="absolute bottom-20 right-[25%] w-12 h-12 rounded-2xl border-2 border-indigo-400/30 dark:border-indigo-500/30 animate-float-1" />
    </div>
  );
}