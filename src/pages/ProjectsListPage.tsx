import { useState, useEffect } from "react";
import { Plus, Archive, Sparkles, FolderOpen, Loader2 } from "lucide-react";
import Page from "../components/Page";
import CreateProjectDialog from "../components/dialog/CreateProjectDialog";
import useApp from "../hooks/useApp";
import useAuth from "../hooks/useAuth";

type ProjectsListPageProps = {
  onOpenProject?: (projectId: number, view?: "roadmap" | "board") => void;
};

export default function ProjectsListPage({
  onOpenProject,
}: ProjectsListPageProps) {
  const { projects, appActions } = useApp();
  const { user, token } = useAuth();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleProjectClick = async (projectId: string) => {
    const result = await appActions.
  };

  useEffect(() => {
    const fetchProjects = async () => {
      if (token) {
        setIsLoading(true);
        await appActions.handleGetProjects(token);
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [token]);

  return (
    <Page>
      {/* Ambient background gradients */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-6 md:py-8">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="text-center">
              <Loader2 className="w-8 h-8 text-sky-400 animate-spin mx-auto mb-4" />
              <p className="text-sm text-slate-400">Loading projects...</p>
            </div>
          </div>
        ) : projects.length > 0 ? (
          <>
            {/* Projects section header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-sky-400" />
                  Your Projects
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {projects.length} active{" "}
                  {projects.length === 1 ? "project" : "projects"}
                </p>
              </div>
              <button
                onClick={() => setIsCreateDialogOpen(true)}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 text-white text-sm font-semibold hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 hover:scale-105"
              >
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                New project
              </button>
            </div>

            {/* Projects grid */}
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <div
                  onClick={() => handleProjectClick(project.id.toString())}
                  key={project.id}
                  className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/80 to-slate-950/80 hover:border-sky-500/60 transition-all shadow-xl shadow-slate-950/50 hover:shadow-sky-500/10"
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative p-5">
                    {/* Project icon and status */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-sky-500/20 to-sky-600/20 border border-sky-500/40 text-sky-300 text-base font-bold shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
                        {project.title.charAt(0).toUpperCase()}
                      </div>
                      {!project.isActive ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-700 text-slate-400 font-medium">
                          <Archive className="w-3 h-3" />
                          Archived
                        </span>
                      ) : (
                        <span className="relative flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/60 text-emerald-200 font-medium shadow-lg shadow-emerald-500/10">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
                          </span>
                          Active
                        </span>
                      )}
                    </div>

                    {/* Project info */}
                    <div className="mb-4">
                      <h3 className="text-base font-semibold text-slate-50 mb-1.5 group-hover:text-sky-400 transition-colors">
                        {project.title}
                      </h3>
                      {project.description && (
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                          {project.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="max-w-md w-full mx-auto text-center">
              <div className="relative inline-block mb-6">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-sky-500/20 rounded-full blur-2xl animate-pulse" />

                {/* Icon container */}
                <div className="relative inline-flex items-center justify-center h-24 w-24 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-slate-800/80 shadow-xl">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/10 via-transparent to-transparent" />
                  <FolderOpen className="w-12 h-12 text-sky-400 relative" />
                </div>
              </div>

              <h3 className="text-xl font-semibold text-slate-100 mb-2">
                No projects yet
              </h3>
              <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                Get started by creating your first project. Organize your tasks,
                track progress, and manage your roadmap.
              </p>

              <button
                onClick={() => setIsCreateDialogOpen(true)}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 text-white text-sm font-semibold hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 hover:scale-105"
              >
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                Create your first project
              </button>

              {/* Decorative elements */}
              <div className="mt-12 flex items-center justify-center gap-8 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-sky-400"></div>
                  <span>Roadmap</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-400"></div>
                  <span>Kanban Board</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-purple-400"></div>
                  <span>Backlog</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Project Dialog */}
      <CreateProjectDialog
        isOpen={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
      />
    </Page>
  );
}
