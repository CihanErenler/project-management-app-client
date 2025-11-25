import { useState } from "react";
import {
  Plus,
  Circle,
  Clock,
  CheckCircle2,
  ListTodo,
  GripVertical,
  Calendar,
  Flag,
  Layers,
} from "lucide-react";

type StoryStatus = "todo" | "doing" | "done";
type StoryPriority = "low" | "medium" | "high" | "urgent";

type Story = {
  id: number;
  title: string;
  description?: string;
  status: StoryStatus;
  priority: StoryPriority;
  roadmapItemId?: number;
  roadmapItemTitle?: string;
  estimatedPoints?: number;
  createdAt: string;
};

// --- MOCK DATA ---

// All stories - both assigned and unassigned
const mockStories: Story[] = [
  // Assigned to roadmap phases
  {
    id: 11,
    title: "Create Hetzner server + non-root user",
    description: "Setup production server infrastructure",
    status: "done",
    priority: "urgent",
    roadmapItemId: 1,
    roadmapItemTitle: "Setup Infra on Hetzner",
    estimatedPoints: 5,
    createdAt: "2024-11-01",
  },
  {
    id: 12,
    title: "Install Postgres + pgvector",
    description: "Database setup with vector extension",
    status: "doing",
    priority: "high",
    roadmapItemId: 1,
    roadmapItemTitle: "Setup Infra on Hetzner",
    estimatedPoints: 3,
    createdAt: "2024-11-02",
  },
  {
    id: 13,
    title: "Configure nginx reverse proxy + HTTPS",
    description: "Security and routing configuration",
    status: "todo",
    priority: "high",
    roadmapItemId: 1,
    roadmapItemTitle: "Setup Infra on Hetzner",
    estimatedPoints: 3,
    createdAt: "2024-11-03",
  },
  {
    id: 21,
    title: "Design chat bubble + panel UI",
    description: "Create beautiful chat interface",
    status: "doing",
    priority: "high",
    roadmapItemId: 2,
    roadmapItemTitle: "Build Chatbot Widget",
    estimatedPoints: 8,
    createdAt: "2024-11-05",
  },
  {
    id: 22,
    title: "Implement embed script for widget",
    status: "todo",
    priority: "medium",
    roadmapItemId: 2,
    roadmapItemTitle: "Build Chatbot Widget",
    estimatedPoints: 5,
    createdAt: "2024-11-06",
  },
  // Unassigned stories (backlog)
  {
    id: 101,
    title: "Add user authentication to admin panel",
    description: "Implement OAuth2 authentication for the admin panel",
    status: "todo",
    priority: "high",
    estimatedPoints: 8,
    createdAt: "2024-11-20",
  },
  {
    id: 102,
    title: "Implement rate limiting for API endpoints",
    description: "Add rate limiting to prevent abuse of public API endpoints",
    status: "todo",
    priority: "urgent",
    estimatedPoints: 5,
    createdAt: "2024-11-18",
  },
  {
    id: 103,
    title: "Create API documentation with Swagger",
    description:
      "Generate comprehensive API documentation using Swagger/OpenAPI",
    status: "todo",
    priority: "medium",
    estimatedPoints: 3,
    createdAt: "2024-11-15",
  },
  {
    id: 104,
    title: "Add analytics tracking to frontend",
    description:
      "Integrate Google Analytics or similar for user behavior tracking",
    status: "todo",
    priority: "low",
    estimatedPoints: 2,
    createdAt: "2024-11-12",
  },
  {
    id: 105,
    title: "Implement caching layer with Redis",
    description: "Add Redis caching for frequently accessed data",
    status: "todo",
    priority: "medium",
    estimatedPoints: 5,
    createdAt: "2024-11-10",
  },
  {
    id: 106,
    title: "Create mobile-responsive design improvements",
    description: "Enhance mobile UX for chat interface and navigation",
    status: "todo",
    priority: "high",
    estimatedPoints: 8,
    createdAt: "2024-11-08",
  },
  {
    id: 107,
    title: "Add automated backup system",
    description: "Setup automated daily backups for database",
    status: "todo",
    priority: "urgent",
    estimatedPoints: 5,
    createdAt: "2024-11-05",
  },
  {
    id: 108,
    title: "Implement error monitoring with Sentry",
    description: "Add Sentry for error tracking and monitoring",
    status: "todo",
    priority: "medium",
    estimatedPoints: 3,
    createdAt: "2024-11-03",
  },
];

// --- PAGE COMPONENT ---

export default function ProjectStoriesPage() {
  const [stories] = useState<Story[]>(mockStories);
  const [filterPriority, setFilterPriority] = useState<StoryPriority | "all">(
    "all"
  );
  const [filterAssignment, setFilterAssignment] = useState<
    "all" | "assigned" | "unassigned"
  >("all");
  const [filterStatus, setFilterStatus] = useState<StoryStatus | "all">("all");
  const [sortBy, setSortBy] = useState<"priority" | "created" | "points">(
    "priority"
  );

  const filteredStories = stories.filter((story) => {
    // Priority filter
    if (filterPriority !== "all" && story.priority !== filterPriority) {
      return false;
    }
    // Assignment filter
    if (filterAssignment === "assigned" && !story.roadmapItemId) {
      return false;
    }
    if (filterAssignment === "unassigned" && story.roadmapItemId) {
      return false;
    }
    // Status filter
    if (filterStatus !== "all" && story.status !== filterStatus) {
      return false;
    }
    return true;
  });

  const sortedStories = [...filteredStories].sort((a, b) => {
    if (sortBy === "priority") {
      const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    if (sortBy === "created") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === "points") {
      return (b.estimatedPoints || 0) - (a.estimatedPoints || 0);
    }
    return 0;
  });

  const handleAddStory = () => {
    console.log("Add new story to backlog");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-6 md:py-8">
        <section>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                <ListTodo className="w-5 h-5 text-emerald-400" />
                All Stories
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                View and manage all stories across your project
              </p>
            </div>
            <button
              onClick={handleAddStory}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-sm font-semibold hover:from-emerald-400 hover:to-emerald-500 transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:scale-105"
            >
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
              New story
            </button>
          </div>

          {/* Filters and Sorting */}
          <div className="flex items-center gap-3 mb-6 p-4 rounded-xl border border-slate-800/80 bg-gradient-to-br from-slate-900/60 to-slate-950/60 backdrop-blur-sm">
            {/* Assignment Filter */}
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-400 font-medium">
                Assignment:
              </label>
              <select
                value={filterAssignment}
                onChange={(e) =>
                  setFilterAssignment(
                    e.target.value as "all" | "assigned" | "unassigned"
                  )
                }
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/80 border border-slate-700/80 text-slate-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/50 transition-all cursor-pointer"
              >
                <option value="all">All</option>
                <option value="assigned">Assigned</option>
                <option value="unassigned">Backlog</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-400 font-medium">
                Status:
              </label>
              <select
                value={filterStatus}
                onChange={(e) =>
                  setFilterStatus(e.target.value as StoryStatus | "all")
                }
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/80 border border-slate-700/80 text-slate-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/50 transition-all cursor-pointer"
              >
                <option value="all">All</option>
                <option value="todo">Todo</option>
                <option value="doing">Doing</option>
                <option value="done">Done</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-400 font-medium">
                Priority:
              </label>
              <select
                value={filterPriority}
                onChange={(e) =>
                  setFilterPriority(e.target.value as StoryPriority | "all")
                }
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/80 border border-slate-700/80 text-slate-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/50 transition-all cursor-pointer"
              >
                <option value="all">All</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-400 font-medium">
                Sort by:
              </label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "priority" | "created" | "points")
                }
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/80 border border-slate-700/80 text-slate-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/50 transition-all cursor-pointer"
              >
                <option value="priority">Priority</option>
                <option value="created">Date</option>
                <option value="points">Points</option>
              </select>
            </div>

            <div className="ml-auto text-xs text-slate-500 font-medium">
              {sortedStories.length}{" "}
              {sortedStories.length === 1 ? "story" : "stories"}
            </div>
          </div>

          {/* Stories List */}
          <div className="space-y-3">
            {sortedStories.length === 0 ? (
              <div className="flex items-center justify-center h-64 rounded-2xl border-2 border-dashed border-slate-800/50 bg-slate-900/20">
                <div className="text-center">
                  <ListTodo className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-sm text-slate-400 font-medium">
                    No stories in backlog
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {filterPriority !== "all"
                      ? `No ${filterPriority} priority stories found`
                      : "Create your first backlog story to get started"}
                  </p>
                </div>
              </div>
            ) : (
              sortedStories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

// --- SUBCOMPONENTS ---

function StoryCard({ story }: { story: Story }) {
  const priorityConfig: Record<
    StoryPriority,
    {
      bg: string;
      border: string;
      text: string;
      icon: React.ReactNode;
      label: string;
    }
  > = {
    urgent: {
      bg: "bg-red-500/10",
      border: "border-red-500/40",
      text: "text-red-300",
      icon: <Flag className="w-3 h-3 fill-current" />,
      label: "Urgent",
    },
    high: {
      bg: "bg-orange-500/10",
      border: "border-orange-500/40",
      text: "text-orange-300",
      icon: <Flag className="w-3 h-3" />,
      label: "High",
    },
    medium: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/40",
      text: "text-amber-300",
      icon: <Flag className="w-3 h-3" />,
      label: "Medium",
    },
    low: {
      bg: "bg-slate-500/10",
      border: "border-slate-500/40",
      text: "text-slate-400",
      icon: <Flag className="w-3 h-3" />,
      label: "Low",
    },
  };

  const statusConfig: Record<
    StoryStatus,
    {
      bg: string;
      border: string;
      text: string;
      icon: React.ReactNode;
      label: string;
    }
  > = {
    todo: {
      bg: "bg-slate-500/10",
      border: "border-slate-500/40",
      text: "text-slate-400",
      icon: <Circle className="w-3 h-3" />,
      label: "Todo",
    },
    doing: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/40",
      text: "text-amber-300",
      icon: <Clock className="w-3 h-3" />,
      label: "In Progress",
    },
    done: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/40",
      text: "text-emerald-300",
      icon: <CheckCircle2 className="w-3 h-3" />,
      label: "Done",
    },
  };

  const priorityStyle = priorityConfig[story.priority];
  const statusStyle = statusConfig[story.status];

  return (
    <div className="group rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-950/90 border border-slate-800/80 hover:border-slate-700 p-4 transition-all shadow-lg hover:shadow-xl hover:scale-[1.01] cursor-pointer">
      <div className="flex items-start gap-4">
        {/* Drag Handle */}
        <div className="flex-shrink-0 pt-1 opacity-0 group-hover:opacity-50 transition-opacity">
          <GripVertical className="w-4 h-4 text-slate-500" />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-sm font-semibold text-slate-50 leading-snug flex-1">
              {story.title}
            </h3>
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Priority Badge */}
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md ${priorityStyle.bg} border ${priorityStyle.border} text-[10px] ${priorityStyle.text} font-medium`}
              >
                {priorityStyle.icon}
                <span>{priorityStyle.label}</span>
              </div>

              {/* Status Badge */}
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md ${statusStyle.bg} border ${statusStyle.border} text-[10px] ${statusStyle.text} font-medium`}
              >
                {statusStyle.icon}
                <span>{statusStyle.label}</span>
              </div>
            </div>
          </div>

          {story.description && (
            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">
              {story.description}
            </p>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-800/50">
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="font-mono">#{story.id}</span>

              {story.estimatedPoints && (
                <div className="flex items-center gap-1.5">
                  <Circle className="w-3 h-3" />
                  <span>{story.estimatedPoints} pts</span>
                </div>
              )}

              <div className="flex items-center gap-1.5">
                <Calendar className="w-3 h-3" />
                <span>
                  {new Date(story.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>

              {story.roadmapItemTitle && (
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-300">
                  <Layers className="w-3 h-3" />
                  <span>{story.roadmapItemTitle}</span>
                </div>
              )}
              {!story.roadmapItemId && (
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-500/10 border border-slate-500/30 text-slate-400">
                  <span className="text-[10px] font-medium">Unassigned</span>
                </div>
              )}
            </div>

            <button className="text-xs text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 hover:text-emerald-300">
              View details
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
