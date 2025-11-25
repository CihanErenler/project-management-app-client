import React from "react";
import {
  Github,
  Info,
  Code2,
  Map,
  ClipboardList,
  LayoutGrid,
  ArrowRight,
} from "lucide-react";
import { Logo } from "../components";

type LandingPageProps = {
  onClickGetStarted?: () => void;
  onClickLogin?: () => void;
};

export default function LandingPage({
  onClickGetStarted,
  onClickLogin,
}: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-slate-900/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo size="md" showFullName showSubtitle />

          <div className="flex items-center gap-3 text-sm">
            <button
              type="button"
              onClick={onClickLogin}
              className="px-4 py-2 text-slate-300 hover:text-sky-300 transition-colors font-medium"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={onClickGetStarted}
              className="px-5 py-2 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 hover:scale-105"
            >
              Get started
            </button>
          </div>
        </div>
      </header>

      {/* Hero + preview */}
      <main className="container mx-auto px-4 pt-16 pb-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr),minmax(0,1.1fr)] items-center">
          {/* Hero text */}
          <section className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-800/80 bg-slate-900/70 px-4 py-2 text-xs text-slate-300 mb-2 backdrop-blur-sm shadow-xl">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span className="font-medium">
                  Self-hosted on Hetzner • Built with Node &amp; Postgres
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50 leading-[1.1]">
                A focused project manager for{" "}
                <span className="bg-gradient-to-r from-sky-400 to-sky-500 bg-clip-text text-transparent">
                  your own work.
                </span>
              </h1>

              <p className="text-base md:text-lg text-slate-400 max-w-xl leading-relaxed">
                Plan your roadmap, track your backlog, and move stories across a
                clean Kanban board. Designed for solo devs building real
                projects, not managing a whole company.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onClickGetStarted}
                className="group inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold hover:from-sky-400 hover:to-sky-500 transition-all shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-105"
              >
                Try the demo
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-slate-700/80 text-slate-200 hover:border-slate-500 hover:bg-slate-900/50 transition-all backdrop-blur-sm"
              >
                <Github className="w-4 h-4 mr-2" />
                View on GitHub
              </button>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/50 border border-slate-800/50 backdrop-blur-sm">
                <Info className="w-4 h-4 text-slate-400" />
                <span className="text-xs text-slate-400">
                  Demo login:{" "}
                  <span className="text-slate-300 font-mono">
                    demo@cihanapps.dev
                  </span>{" "}
                  / <span className="text-slate-300 font-mono">demo1234</span>
                </span>
              </div>
            </div>
          </section>

          {/* Right side features */}
          <section className="relative space-y-4">
            {/* Enhanced glow effects */}
            <div className="pointer-events-none absolute inset-0 -top-20 -right-10 blur-3xl opacity-40 bg-gradient-to-br from-sky-500/30 via-emerald-500/20 to-purple-500/20" />

            <section className="grid grid-cols-3 gap-4">
              {/* Feature Card 1 */}
              <div className="relative group">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="min-h-[150px] relative rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/90 to-slate-950/90 shadow-xl p-6 backdrop-blur-sm hover:border-sky-500/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-sky-600/20 border border-sky-500/40 shadow-lg shadow-sky-500/20">
                        <Map className="w-6 h-6 text-sky-300" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-50 mb-2">
                        Visual Roadmap Planning
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Break down your projects into phases and epics. See the
                        big picture and plan iteratively with a timeline view of
                        your work.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Card 2 */}
              <div className="relative group">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="min-h-[150px] relative rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/90 to-slate-950/90 shadow-xl p-6 backdrop-blur-sm hover:border-amber-500/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/40 shadow-lg shadow-amber-500/20">
                        <ClipboardList className="w-6 h-6 text-amber-200" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-50 mb-2">
                        Organized Backlog
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Keep track of all your ideas, stories, and tasks in one
                        place. Prioritize and groom your backlog effortlessly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Card 3 */}
              <div className="relative group">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="min-h-[150px] relative rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/90 to-slate-950/90 shadow-xl p-6 backdrop-blur-sm hover:border-emerald-500/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 border border-emerald-500/40 shadow-lg shadow-emerald-500/20">
                        <LayoutGrid className="w-6 h-6 text-emerald-200" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-50 mb-2">
                        Intuitive Kanban Board
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Drag and drop stories between columns. Visualize your
                        workflow from Todo to Done with a clean, modern
                        interface.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats/Benefits */}
            <div className="relative mt-16 rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/60 to-slate-950/60 shadow-xl p-6 backdrop-blur-sm">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-sky-400 mb-1">
                    100%
                  </div>
                  <div className="text-xs text-slate-400">Focused</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-400 mb-1">
                    Solo
                  </div>
                  <div className="text-xs text-slate-400">Developer</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-400 mb-1">
                    Self
                  </div>
                  <div className="text-xs text-slate-400">Hosted</div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Tech strip */}
        <section className="mt-16 pt-10 border-t border-slate-900/80">
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-slate-500 mb-5 flex items-center gap-2">
            <Code2 className="w-4 h-4" />
            Under the hood
          </p>
          <div className="flex flex-wrap gap-3">
            <TechTag label="React + TypeScript" />
            <TechTag label="Tailwind CSS" />
            <TechTag label="Node.js + Express" />
            <TechTag label="PostgreSQL + pgvector-ready" />
            <TechTag label="Deployed on Hetzner" />
            <TechTag label="Reverse proxy with nginx" />
          </div>
        </section>
      </main>
    </div>
  );
}

// --- Small subcomponents ---

function FeaturePill(props: {
  label: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="group relative rounded-xl border border-slate-800/80 bg-slate-900/70 hover:bg-slate-900 px-4 py-3 transition-all hover:border-slate-700 hover:shadow-lg hover:shadow-sky-500/5">
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-sky-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative flex items-start gap-3">
        <span className="text-sky-400 mt-0.5">{props.icon}</span>
        <div>
          <div className="text-xs font-semibold text-slate-100 mb-1">
            {props.label}
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            {props.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function TechTag(props: { label: string }) {
  return (
    <span className="group inline-flex items-center gap-2 px-3 py-2 rounded-full border border-slate-800/80 bg-slate-950/70 hover:bg-slate-900/70 text-slate-300 hover:text-slate-200 text-xs transition-all hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/50 cursor-default backdrop-blur-sm">
      <span className="w-1.5 h-1.5 rounded-full bg-slate-500 group-hover:bg-sky-400 transition-colors" />
      {props.label}
    </span>
  );
}
