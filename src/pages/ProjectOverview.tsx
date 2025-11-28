import {
  Map,
  ClipboardList,
  LayoutGrid,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { useParams } from "react-router";

type Project = {
  id: number;
  name: string;
  description?: string;
  createdAt: string; // ISO string or formatted date
};

type ProjectOverviewPageProps = {
  project?: Project; // optional – will fall back to mock if not provided
  onBackToProjects?: () => void;
  onOpenRoadmap?: (projectId: number) => void;
  onOpenBacklog?: (projectId: number) => void;
  onOpenBoard?: (projectId: number) => void;
  isLoading?: boolean;
};

// Mock project for now – replace with real data from API/route
const mockProject: Project = {
  id: 1,
  name: "AI Portfolio Chatbot",
  description:
    "Internal project to manage my portfolio chatbot, infra setup, and future improvements.",
  createdAt: "2025-11-15T12:34:56.000Z",
};

export default function ProjectOverviewPage({
  project: projectProp,
  onBackToProjects,
  onOpenRoadmap,
  onOpenBacklog,
  onOpenBoard,
  isLoading = false,
}: ProjectOverviewPageProps) {
  const project = projectProp ?? mockProject;

  const createdDate = new Date(project.createdAt);
  const createdAtFormatted = createdDate.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const handleOpenRoadmap = () => onOpenRoadmap?.(project.id);
  const handleOpenBacklog = () => onOpenBacklog?.(project.id);
  const handleOpenBoard = () => onOpenBoard?.(project.id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      {isLoading ? (
        <div className="container mx-auto px-4 py-6 md:py-8">
          {/* Header skeleton */}
          <div className="mb-6 pb-4 border-b border-slate-900/80">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex-1">
                <div className="h-10 w-80 bg-slate-800/50 rounded-lg animate-pulse mb-3" />
                <div className="h-4 w-full max-w-2xl bg-slate-800/50 rounded animate-pulse" />
              </div>
              <div className="h-10 w-48 bg-slate-800/50 rounded-lg animate-pulse" />
            </div>
          </div>

          {/* Section title skeleton */}
          <div className="mb-6">
            <div className="h-6 w-40 bg-slate-800/50 rounded animate-pulse mb-2" />
            <div className="h-4 w-96 bg-slate-800/50 rounded animate-pulse" />
          </div>

          {/* Cards skeleton */}
          <div className="grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 animate-pulse"
              >
                <div className="h-12 w-12 bg-slate-800/50 rounded-xl mb-4" />
                <div className="h-6 w-32 bg-slate-800/50 rounded mb-3" />
                <div className="h-4 w-full bg-slate-800/50 rounded mb-2" />
                <div className="h-4 w-3/4 bg-slate-800/50 rounded" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="container mx-auto px-4 py-6 md:py-8">
          {/* Header with Logo */}
          <div className="mb-6 pb-4 border-b border-slate-900/80">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                    {project.name}
                  </h1>
                </div>
                {project.description && (
                  <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
                    {project.description}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-slate-400 px-3 py-2 rounded-lg border border-slate-800/80 bg-slate-900/50 backdrop-blur-sm">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    Created{" "}
                    <span className="text-slate-300 font-medium">
                      {createdAtFormatted}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section title */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-1">
              Project Views
            </h2>
            <p className="text-sm text-slate-400">
              Jump into the roadmap, backlog, or Kanban board for this project.
            </p>
          </div>

          {/* 3 nav cards */}
          <div className="grid gap-5 md:grid-cols-3">
            {/* Roadmap card */}
            <button
              type="button"
              onClick={handleOpenRoadmap}
              className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/80 hover:border-sky-500/60 transition-all shadow-xl shadow-slate-950/50 hover:shadow-sky-500/20 text-left p-6 flex flex-col gap-3 hover:scale-[1.02]"
            >
              {/* Glow effects */}
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-sky-500/20 blur-3xl group-hover:bg-sky-500/30 transition-all" />
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-sky-500/20 to-sky-600/20 border border-sky-500/40 shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-transform mb-3">
                  <Map className="w-6 h-6 text-sky-300" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-50 group-hover:text-sky-400 transition-colors mb-2">
                    Roadmap
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    High-level phases and epics. See how this project is
                    structured over time.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-sky-300 font-medium pt-3 border-t border-slate-800/50">
                  <span>View roadmap</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>

            {/* Backlog card */}
            <button
              type="button"
              onClick={handleOpenBacklog}
              className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/80 hover:border-amber-500/60 transition-all shadow-xl shadow-slate-950/50 hover:shadow-amber-500/20 text-left p-6 flex flex-col gap-3 hover:scale-[1.02]"
            >
              {/* Glow effects */}
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-amber-500/20 blur-3xl group-hover:bg-amber-500/30 transition-all" />
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/40 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform mb-3">
                  <ClipboardList className="w-6 h-6 text-amber-200" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-50 group-hover:text-amber-300 transition-colors mb-2">
                    Backlog
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Linear list of stories and ideas. Great for scanning and
                    grooming upcoming work.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-amber-200 font-medium pt-3 border-t border-slate-800/50">
                  <span>View backlog</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>

            {/* Board card */}
            <button
              type="button"
              onClick={handleOpenBoard}
              className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/80 hover:border-emerald-500/60 transition-all shadow-xl shadow-slate-950/50 hover:shadow-emerald-500/20 text-left p-6 flex flex-col gap-3 hover:scale-[1.02]"
            >
              {/* Glow effects */}
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-emerald-500/20 blur-3xl group-hover:bg-emerald-500/30 transition-all" />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 border border-emerald-500/40 shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform mb-3">
                  <LayoutGrid className="w-6 h-6 text-emerald-200" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-50 group-hover:text-emerald-300 transition-colors mb-2">
                    Kanban Board
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Visual board with Todo, Doing, Done columns. Drag &amp; drop
                    friendly view of work.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-emerald-200 font-medium pt-3 border-t border-slate-800/50">
                  <span>View board</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
