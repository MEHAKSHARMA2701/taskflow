import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TiltCard from "../components/TiltCard";
import ScrollReveal from "../components/ScrollReveal";
import Counter from "../components/Counter";
import Spotlight from "../components/Spotlight";
import Particles from "../components/Particles";
import ThemeToggle from "../components/ThemeToggle";
import FloatingShapes from "../components/FloatingShapes";
import TechMarquee from "../components/TechMarquee";
import Scene3D from "../components/Scene3D";

const FEATURES = [
  {
    title: "Smart Task Management",
    desc: "Create, categorize, and prioritize tasks with due dates — all in one clean interface.",
    icon: "✓",
  },
  {
    title: "Kanban Board",
    desc: "Drag and drop tasks between To Do, In Progress, and Done — visualize your workflow instantly.",
    icon: "▤",
  },
  {
    title: "Analytics Dashboard",
    desc: "Track completion rates and priority breakdowns with live charts that update as you work.",
    icon: "◔",
  },
  {
    title: "Secure & Private",
    desc: "JWT-based authentication keeps your tasks yours — every account's data is fully isolated.",
    icon: "🔒",
  },
];

const STEPS = [
  { num: "01", title: "Create your account", desc: "Sign up in seconds — no credit card, no fuss." },
  { num: "02", title: "Add your tasks", desc: "Set priorities, categories, and due dates as you go." },
  { num: "03", title: "Track and finish", desc: "Drag across your board and watch your dashboard fill up." },
];

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-white dark:bg-slate-950 overflow-hidden">
      <Spotlight />

      {/* Sticky Navbar */}
      <nav
        className={`sticky top-0 z-30 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg shadow-sm border-b border-slate-100 dark:border-slate-800"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-600 text-white font-bold text-lg">
              T
            </div>
            <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              TaskFlow
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <ThemeToggle />
            <a href="#features" className="hidden md:block text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition">
              Features
            </a>
            <a href="#how-it-works" className="hidden md:block text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition">
              How it works
            </a>
            <Link to="/login" className="hidden sm:block text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition">
              Log in
            </Link>
            <Link
              to="/register"
              className="text-xs sm:text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white px-3 sm:px-4 py-2 rounded-lg transition-all hover:-translate-y-0.5 shadow-sm shadow-brand-600/20 hover:shadow-lg hover:shadow-brand-600/30 whitespace-nowrap"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-4 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-24 max-w-6xl mx-auto">
        <div className="absolute inset-0 -top-20 h-[700px]">
          <Scene3D />
        </div>
        <div className="absolute inset-0 -top-20 h-[600px] bg-grid bg-grid-fade bg-grid-animated pointer-events-none" />
        <Particles count={12} />
        <FloatingShapes />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-400/50 dark:bg-brand-700/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-indigo-400/50 dark:bg-indigo-800/30 rounded-full blur-3xl animate-blob-delay" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-purple-400/40 dark:bg-purple-800/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: "1.5s" }} />
        <div className="absolute inset-0 -top-20 h-[600px] bg-noise mix-blend-overlay pointer-events-none" />

        <div className="relative text-center animate-fade-in-up">
          <span className="inline-block text-xs font-semibold tracking-wide text-brand-700 dark:text-brand-300 bg-brand-100 dark:bg-brand-900/40 px-3 py-1 rounded-full mb-6">
            Full-stack task management, built for focus
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight px-2">
            Organize your work.
            <br />
            <span className="bg-gradient-to-r from-brand-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient-move_4s_ease_infinite]">
              Ship what matters.
            </span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto px-4">
            TaskFlow combines a Kanban board, smart filters, and live analytics
            into one fast, secure app — so you spend less time managing tasks
            and more time finishing them.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
            <Link
              to="/register"
              className="w-full sm:w-auto text-center bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-brand-600/25 hover:shadow-xl hover:shadow-brand-600/30"
            >
              Get started — it's free
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto text-center text-slate-700 dark:text-slate-200 font-semibold px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              Log in
            </Link>
          </div>
        </div>

        {/* Hero preview card with tilt */}
        <div className="relative mt-16 sm:mt-20 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-4 border border-dashed border-brand-300/40 dark:border-brand-700/30 rounded-3xl animate-spin-slow pointer-events-none hidden sm:block" />
          <TiltCard className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 shadow-2xl shadow-slate-400/30 dark:shadow-black/50 p-4 sm:p-6 border border-slate-700">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {["To Do", "In Progress", "Done"].map((col, i) => (
                <div key={col} className="bg-slate-800/60 rounded-lg p-2 sm:p-3">
                  <p className="text-[10px] sm:text-xs font-semibold text-slate-400 mb-2">{col}</p>
                  <div className="space-y-2">
                    <div className="bg-slate-700/80 rounded-md p-2 h-10 sm:h-12" />
                    {i !== 2 && <div className="bg-slate-700/50 rounded-md p-2 h-10 sm:h-12" />}
                  </div>
                </div>
              ))}
            </div>
          </TiltCard>
        </div>
      </section>

      <TechMarquee />

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-600 dark:text-brand-400">
                <Counter target={16} suffix="+" />
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">API endpoints tested</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-600 dark:text-brand-400">
                <Counter target={100} suffix="%" />
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Test coverage on core flows</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-600 dark:text-brand-400">
                <Counter target={3} />
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Board views: List, Kanban, Charts</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-600 dark:text-brand-400">
                <Counter target={0} suffix="ms lag" />
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Optimistic drag-and-drop</p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Everything you need</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500 dark:text-slate-400">
              A complete task management system, built end-to-end.
            </p>
          </div>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {FEATURES.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 100}>
              <div className="group p-5 sm:p-6 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-400 dark:hover:border-brand-600 hover:shadow-xl hover:shadow-brand-100/60 dark:hover:shadow-none transition-all hover:-translate-y-1">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center text-lg sm:text-xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1.5">{f.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <ScrollReveal>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">How it works</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-500 dark:text-slate-400">Three steps to a clearer workday.</p>
          </div>
        </ScrollReveal>
        <div className="relative grid sm:grid-cols-3 gap-8 sm:gap-10">
          <div className="hidden sm:block absolute top-6 left-[16.66%] right-[16.66%] h-px bg-slate-200 dark:bg-slate-800" />
          {STEPS.map((s, i) => (
            <ScrollReveal key={s.num} delay={i * 150}>
              <div className="relative text-center">
                <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-brand-600 text-white font-bold flex items-center justify-center mb-4 shadow-lg shadow-brand-600/30">
                  {s.num}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1.5">{s.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <ScrollReveal>
          <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-indigo-700 p-8 sm:p-12 shadow-xl shadow-brand-600/20 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <h2 className="relative text-2xl sm:text-3xl font-bold text-white">Ready to get organized?</h2>
            <p className="relative mt-3 text-sm sm:text-base text-brand-100">Create your free account and start your first board in under a minute.</p>
            <Link
              to="/register"
              className="relative inline-block mt-8 bg-white text-brand-700 font-semibold px-6 py-3 rounded-xl hover:-translate-y-0.5 transition-all shadow-lg"
            >
              Create free account
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <footer className="text-center text-sm text-slate-400 dark:text-slate-600 py-8 px-4">
        Built with FastAPI, React & Tailwind CSS
      </footer>
    </div>
  );
}