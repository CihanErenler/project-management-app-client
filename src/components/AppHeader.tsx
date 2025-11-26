import { useRef, useState } from "react";
import { ChevronDown, LogOut, Check, Search } from "lucide-react";
import { Link, useLocation } from "react-router";
import { Logo } from "./index";
import useClose from "../hooks/useClose";
import NAV_BAR_ITEMS from "../constants/navBar";
import useNavigationLink from "../hooks/useNavigationLink";
import useAuth from "../hooks/useAuth";

type Project = {
  id: number;
  name: string;
};

type AppHeaderProps = {
  currentProject?: Project;
  projects?: Project[];
  currentView?: "roadmap" | "backlog" | "board";
  onProjectChange?: (projectId: number) => void;
  onLogout?: () => void;
  onNavigate?: (view: "roadmap" | "backlog" | "board") => void;
  onSearch?: (query: string) => void;
};

export default function AppHeader({
  currentProject,
  projects = [],
  currentView = "roadmap",
  onProjectChange,
  onLogout,
  onNavigate,
  onSearch,
}: AppHeaderProps) {
  const [isProjectDropdownOpen, setIsProjectDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const { handleLogout, user } = useAuth();

  const projectDropdownRef = useRef<HTMLDivElement>(null);

  useClose(projectDropdownRef as React.RefObject<HTMLElement>, () =>
    setIsProjectDropdownOpen(false)
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch?.(query);
  };

  return (
    <header className="border-b border-slate-900/80 bg-slate-950/95 backdrop-blur-xl z-[9]">
      <div className="container mx-auto px-4">
        {/* First Row: Logo, Project Switcher | User Info */}
        <div className="py-4 flex items-center justify-between">
          {/* Left side */}
          <div className="flex items-center gap-4">
            <Logo size="md" />

            {currentProject && (
              <>
                <div className="h-6 w-px bg-slate-800" />

                {/* Project Switcher */}
                <div ref={projectDropdownRef} className="relative">
                  <button
                    onClick={() =>
                      setIsProjectDropdownOpen(!isProjectDropdownOpen)
                    }
                    className="group inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-800/80 bg-slate-900/50 hover:bg-slate-900 hover:border-slate-700 text-slate-200 hover:text-slate-100 text-sm font-medium transition-all backdrop-blur-sm"
                  >
                    <div className="inline-flex items-center justify-center h-6 w-6 rounded-lg bg-gradient-to-br from-sky-500/20 to-sky-600/20 border border-sky-500/40 text-sky-300 text-xs font-bold">
                      {currentProject.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="max-w-[200px] truncate">
                      {currentProject.name}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        isProjectDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown */}
                  {isProjectDropdownOpen && projects.length > 0 && (
                    <div className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-slate-800/80 bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-slate-950/50 py-2 max-h-80 overflow-y-auto z-50">
                      <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Switch Project
                      </div>
                      {projects.map((project) => (
                        <button
                          key={project.id}
                          onClick={() => {
                            onProjectChange?.(project.id);
                            setIsProjectDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 hover:bg-slate-800/50 transition-colors text-left"
                        >
                          <div className="inline-flex items-center justify-center h-7 w-7 rounded-lg bg-gradient-to-br from-sky-500/20 to-sky-600/20 border border-sky-500/40 text-sky-300 text-xs font-bold flex-shrink-0">
                            {project.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-sm text-slate-200 flex-1 truncate">
                            {project.name}
                          </span>
                          {currentProject.id === project.id && (
                            <Check className="w-4 h-4 text-sky-400 flex-shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Overlay to close dropdown */}
                  {isProjectDropdownOpen && (
                    <div
                      className="fixed inset-0 z-[-1]"
                      onClick={() => setIsProjectDropdownOpen(false)}
                    />
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-800/80 bg-slate-900/50 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
              <span className="text-xs text-slate-300">{user?.email}</span>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-700/80 hover:border-red-500/50 bg-slate-900/30 hover:bg-red-500/10 text-slate-300 hover:text-red-300 text-xs font-medium transition-all backdrop-blur-sm"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* Second Row: Navigation + Search */}
        {currentProject && (
          <div className="flex items-center justify-between gap-4 pb-3 border-t border-slate-900/50 pt-3">
            {/* Navigation Tabs */}
            <div className="flex items-center gap-2">
              {NAV_BAR_ITEMS.map((item) => {
                const navLink = useNavigationLink(item.path);
                const isActive = location.pathname === navLink;

                return (
                  <Link
                    key={item.path}
                    to={navLink}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? "bg-sky-500/15 border border-sky-500/50 text-sky-300 shadow-lg shadow-sky-500/10"
                        : "border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Search Field */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none z-10" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Search stories, tasks..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-800/80 bg-slate-900/50 text-slate-200 placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500/50 transition-all backdrop-blur-sm relative"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
