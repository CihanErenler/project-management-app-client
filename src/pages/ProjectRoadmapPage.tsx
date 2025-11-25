import { useState } from "react";
import {
  Plus,
  Circle,
  Clock,
  CheckCircle2,
  Layers,
  ListTodo,
  Archive,
} from "lucide-react";
import CreatePhaseDialog from "../components/dialog/CreatePhaseDialog";
import CreateStoryDialog from "../components/dialog/CreateStoryDialog";

type RoadmapItem = {
  id: number;
  title: string;
  description: string;
  position: number;
};

type StoryStatus = "todo" | "doing" | "done";

type Story = {
  id: number;
  title: string;
  description?: string;
  status: StoryStatus;
  roadmapItemId?: number;
  roadmapItemTitle?: string;
};

// --- MOCK DATA (swap later with real data) ---

const mockRoadmap: RoadmapItem[] = [
  {
    id: 1,
    title: "Setup Infra on Hetzner",
    description: "Create server, install Postgres, Node.js, nginx, and HTTPS.",
    position: 0,
  },
  {
    id: 2,
    title: "Build Chatbot Widget",
    description: "Design and implement the chat UI and embed script.",
    position: 1,
  },
  {
    id: 3,
    title: "RAG & Portfolio Integration",
    description: "Seed portfolio data into pgvector and tune responses.",
    position: 2,
  },
  {
    id: 4,
    title: "Deploy to production",
    description: "Deploy the chatbot widget and backend to production.",
    position: 3,
  },
  {
    id: 4,
    title: "Improve RAG response quality",
    description:
      "Tune the RAG response quality by adding more context and refining the query.",
    position: 4,
  },
];

const mockStories: Story[] = [
  {
    id: 11,
    title: "Create Hetzner server + non-root user",
    description: "Set up VPS with secure non-root user access",
    status: "done",
    roadmapItemId: 1,
    roadmapItemTitle: "Setup Infra on Hetzner",
  },
  {
    id: 12,
    title: "Install Postgres + pgvector",
    description: "Install and configure PostgreSQL with pgvector extension",
    status: "doing",
    roadmapItemId: 1,
    roadmapItemTitle: "Setup Infra on Hetzner",
  },
  {
    id: 13,
    title: "Configure nginx reverse proxy + HTTPS",
    description: "Set up nginx as reverse proxy with SSL certificates",
    status: "todo",
    roadmapItemId: 1,
    roadmapItemTitle: "Setup Infra on Hetzner",
  },
  {
    id: 21,
    title: "Design chat bubble + panel UI",
    description: "Create modern chat interface with smooth animations",
    status: "doing",
    roadmapItemId: 2,
    roadmapItemTitle: "Build Chatbot Widget",
  },
  {
    id: 22,
    title: "Implement embed script for widget",
    description: "JavaScript embed code for easy integration",
    status: "todo",
    roadmapItemId: 2,
    roadmapItemTitle: "Build Chatbot Widget",
  },
  {
    id: 31,
    title: "Seed portfolio docs into documents table",
    description: "Import portfolio content into vector database",
    status: "todo",
    roadmapItemId: 3,
    roadmapItemTitle: "RAG & Portfolio Integration",
  },
  {
    id: 32,
    title: "Implement RAG query flow in /api/chat",
    description: "Build RAG pipeline for contextual responses",
    status: "todo",
    roadmapItemId: 3,
    roadmapItemTitle: "RAG & Portfolio Integration",
  },
  // Backlog stories (no roadmapItemId)
  {
    id: 101,
    title: "Add user authentication to admin panel",
    description: "Implement OAuth2 authentication for the admin panel",
    status: "todo",
  },
  {
    id: 102,
    title: "Implement rate limiting for API endpoints",
    description: "Add rate limiting to prevent API abuse",
    status: "todo",
  },
  {
    id: 103,
    title: "Create API documentation with Swagger",
    description: "Generate comprehensive API documentation",
    status: "todo",
  },
  {
    id: 104,
    title: "Add analytics tracking to frontend",
    description: "Integrate Google Analytics for user behavior tracking",
    status: "todo",
  },
];

// --- PAGE COMPONENT ---

export default function ProjectRoadmapPage() {
  const roadmapItems = mockRoadmap
    .slice()
    .sort((a, b) => a.position - b.position);
  const stories = mockStories;

  const [openDialog, setOpenDialog] = useState(true);
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<
    number | "all" | "backlog"
  >(roadmapItems[0]?.id ?? "all");

  // Calculate story counts for each phase
  const getStoryCountForPhase = (phaseId: number) =>
    stories.filter((s) => s.roadmapItemId === phaseId).length;

  const getCompletedCountForPhase = (phaseId: number) =>
    stories.filter((s) => s.roadmapItemId === phaseId && s.status === "done")
      .length;

  const backlogCount = stories.filter((s) => !s.roadmapItemId).length;

  const selectedItem =
    selectedRoadmapId === "all" || selectedRoadmapId === "backlog"
      ? null
      : roadmapItems.find((r) => r.id === selectedRoadmapId) ?? null;

  const filteredStories =
    selectedRoadmapId === "all"
      ? stories.filter((s) => s.roadmapItemId) // Only show stories assigned to phases
      : selectedRoadmapId === "backlog"
      ? stories.filter((s) => !s.roadmapItemId) // Only show unassigned stories
      : stories.filter((s) => s.roadmapItemId === selectedRoadmapId);

  const [selectedStoryId, setSelectedStoryId] = useState<number | null>(null);

  const selectedStory = selectedStoryId
    ? filteredStories.find((s) => s.id === selectedStoryId) || null
    : null;

  return (
    <div className="h-[calc(100vh-138px)] flex bg-slate-950 text-slate-50 relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* 3-Column Layout */}
      <div className="flex w-full">
        {/* Left Column: Roadmap Phases List */}
        <RoadmapList
          items={roadmapItems}
          selectedId={selectedRoadmapId}
          onSelect={setSelectedRoadmapId}
          getStoryCount={getStoryCountForPhase}
          getCompletedCount={getCompletedCountForPhase}
          backlogCount={backlogCount}
        />

        {/* Middle Column: Stories List */}
        <StoriesList
          selectedItem={selectedItem}
          stories={filteredStories}
          isBacklog={selectedRoadmapId === "backlog"}
          selectedStoryId={selectedStoryId}
          onStorySelect={setSelectedStoryId}
        />

        {/* Right Column: Story Preview */}
        <StoryPreview story={selectedStory} />
      </div>
    </div>
  );
}

// --- SUBCOMPONENTS ---

function RoadmapList({
  items,
  selectedId,
  onSelect,
  getStoryCount,
  getCompletedCount,
  backlogCount,
}: {
  items: RoadmapItem[];
  selectedId: number | "all" | "backlog";
  onSelect: (id: number | "all" | "backlog") => void;
  getStoryCount: (phaseId: number) => number;
  getCompletedCount: (phaseId: number) => number;
  backlogCount: number;
}) {
  const [isAddPhaseDialogOpen, setIsAddPhaseDialogOpen] = useState(false);

  const handleCreatePhase = (phase: { title: string; description: string }) => {
    console.log("Creating new phase:", phase);
    // Add your phase creation logic here
    // Example: setRoadmapItems([...roadmapItems, { id: Date.now(), ...phase, position: roadmapItems.length }]);
  };
  return (
    <div className="w-[400px] flex-shrink-0 border-r border-slate-800/80 bg-slate-950/60 flex flex-col">
      {/* Header with Action Button */}
      <div className="p-4 border-b border-slate-800/50 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <Layers className="w-5 h-5 text-sky-400" />
              Roadmap Phases
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Select a phase to view stories
            </p>
          </div>
        </div>
        <button
          className="w-full group inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 text-white text-sm font-semibold hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 hover:scale-105"
          onClick={() => setIsAddPhaseDialogOpen(true)}
        >
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
          Add phase
        </button>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {/* Backlog Section */}
        <button
          onClick={() => onSelect("backlog")}
          className={`group relative w-full rounded-xl px-4 py-3 text-left border transition-all ${
            selectedId === "backlog"
              ? "border-indigo-500/60 bg-gradient-to-br from-indigo-500/15 to-indigo-500/5 shadow-lg shadow-indigo-500/10"
              : "border-slate-800/80 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900"
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            <div
              className={`inline-flex items-center justify-center h-8 w-8 rounded-lg transition-colors ${
                selectedId === "backlog"
                  ? "bg-indigo-500/20 border border-indigo-500/40 text-indigo-300"
                  : "bg-slate-800/80 border border-slate-700 text-slate-400"
              }`}
            >
              <Archive className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div
                className={`font-semibold text-sm ${
                  selectedId === "backlog"
                    ? "text-indigo-100"
                    : "text-slate-200"
                }`}
              >
                Backlog
              </div>
            </div>
            {backlogCount > 0 && (
              <div
                className={`px-2 py-0.5 rounded-md text-xs font-semibold ${
                  selectedId === "backlog"
                    ? "bg-indigo-400/20 text-indigo-200"
                    : "bg-slate-700/50 text-slate-300"
                }`}
              >
                {backlogCount}
              </div>
            )}
          </div>
          <p className="text-xs text-slate-400 leading-relaxed pl-11">
            Unassigned stories waiting for planning
          </p>
        </button>

        <div className="h-px bg-slate-800/50 my-1" />
        {/* Optional "All items" row */}
        <button
          onClick={() => onSelect("all")}
          className={`group relative w-full rounded-xl px-4 py-3 text-left border transition-all ${
            selectedId === "all"
              ? "border-sky-500/60 bg-gradient-to-br from-sky-500/15 to-sky-500/5 shadow-lg shadow-sky-500/10"
              : "border-slate-800/80 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900"
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            <div
              className={`inline-flex items-center justify-center h-8 w-8 rounded-lg transition-colors ${
                selectedId === "all"
                  ? "bg-sky-500/20 border border-sky-500/40 text-sky-300"
                  : "bg-slate-800/80 border border-slate-700 text-slate-400"
              }`}
            >
              <Layers className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div
                className={`font-semibold text-sm ${
                  selectedId === "all" ? "text-sky-100" : "text-slate-200"
                }`}
              >
                All Phases
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed pl-11">
            Show stories across every phase
          </p>
        </button>

        {items.map((item, index) => {
          const storyCount = getStoryCount(item.id);
          const completedCount = getCompletedCount(item.id);
          const progress =
            storyCount > 0 ? (completedCount / storyCount) * 100 : 0;

          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`group relative w-full rounded-xl px-4 py-3.5 text-left border transition-all ${
                selectedId === item.id
                  ? "border-sky-500/60 bg-gradient-to-br from-sky-500/15 to-sky-500/5 shadow-lg shadow-sky-500/10"
                  : "border-slate-800/80 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900"
              }`}
            >
              <div className="flex items-start gap-3 mb-2">
                <div
                  className={`inline-flex items-center justify-center h-8 w-8 rounded-lg text-xs font-bold transition-colors ${
                    selectedId === item.id
                      ? "bg-sky-500/20 border border-sky-500/40 text-sky-300"
                      : "bg-slate-800/80 border border-slate-700 text-slate-400"
                  }`}
                >
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] uppercase tracking-wider font-semibold ${
                        selectedId === item.id
                          ? "text-sky-400"
                          : "text-slate-500"
                      }`}
                    >
                      Phase {index + 1}
                    </span>
                    {storyCount > 0 && (
                      <div
                        className={`px-2 py-0.5 rounded-md text-xs font-semibold ${
                          selectedId === item.id
                            ? "bg-sky-400/20 text-sky-200"
                            : "bg-slate-700/50 text-slate-300"
                        }`}
                      >
                        {storyCount}
                      </div>
                    )}
                  </div>
                  <div
                    className={`text-sm font-semibold mt-0.5 ${
                      selectedId === item.id ? "text-sky-100" : "text-slate-200"
                    }`}
                  >
                    {item.title}
                  </div>
                </div>
              </div>
              {item.description && (
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed pl-11 mb-2">
                  {item.description}
                </p>
              )}
              {storyCount > 0 && (
                <div className="pl-11">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-1.5 bg-slate-800/80 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          progress === 100 ? "bg-emerald-500" : "bg-sky-500"
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {completedCount}/{storyCount}
                    </span>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <CreatePhaseDialog
        isOpen={isAddPhaseDialogOpen}
        onClose={() => setIsAddPhaseDialogOpen(false)}
        onSubmit={handleCreatePhase}
      />
    </div>
  );
}

function StoriesList({
  selectedItem,
  stories,
  isBacklog = false,
  selectedStoryId,
  onStorySelect,
}: {
  selectedItem: RoadmapItem | null;
  stories: Story[];
  isBacklog?: boolean;
  selectedStoryId: number | null;
  onStorySelect: (storyId: number) => void;
}) {
  const [isAddStoryDialogOpen, setIsAddStoryDialogOpen] = useState(false);

  const title = selectedItem
    ? selectedItem.title
    : isBacklog
    ? "Backlog"
    : "All Phases";

  const icon = isBacklog ? (
    <Archive className="w-5 h-5 text-indigo-400" />
  ) : (
    <ListTodo className="w-5 h-5 text-emerald-400" />
  );

  const handleCreateStory = (story: {
    title: string;
    description: string;
    status: "todo" | "doing" | "done";
    roadmapItemId?: number;
  }) => {
    console.log("Creating new story:", story);
    // Add your story creation logic here
    // Example: setStories([...stories, { id: Date.now(), ...story }]);
  };

  return (
    <div className="w-[400px] flex-shrink-0 border-r border-slate-800/80 bg-slate-950/40 flex flex-col">
      {/* Header with Action Button */}
      <div className="p-4 border-b border-slate-800/50 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              {icon}
              <h2 className="text-base font-semibold text-slate-100">
                {isBacklog
                  ? "Backlog Stories"
                  : selectedItem
                  ? "Stories"
                  : "All Stories"}
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              {isBacklog ? (
                "Unassigned stories"
              ) : selectedItem ? (
                <>
                  <span className="text-sky-400 font-medium">{title}</span>
                </>
              ) : (
                "All phases"
              )}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {stories.length === 0
                ? "No stories"
                : `${stories.length} ${
                    stories.length === 1 ? "story" : "stories"
                  }`}
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsAddStoryDialogOpen(true)}
          className="w-full group inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-sm font-semibold hover:from-emerald-400 hover:to-emerald-500 transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:scale-105"
        >
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
          New story
        </button>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {stories.length === 0 ? (
          <div className="flex items-center justify-center h-48">
            <div className="text-center">
              {isBacklog ? (
                <Archive className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              ) : (
                <ListTodo className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              )}
              <p className="text-sm text-slate-500">No stories yet</p>
              <p className="text-xs text-slate-600 mt-1">
                {isBacklog
                  ? "All stories have been assigned"
                  : "Create your first story"}
              </p>
            </div>
          </div>
        ) : (
          stories.map((story) => (
            <StoryRow
              key={story.id}
              story={story}
              isSelected={selectedStoryId === story.id}
              onSelect={() => onStorySelect(story.id)}
            />
          ))
        )}
      </div>

      <CreateStoryDialog
        isOpen={isAddStoryDialogOpen}
        onClose={() => setIsAddStoryDialogOpen(false)}
        onSubmit={handleCreateStory}
        roadmapPhases={mockRoadmap}
      />
    </div>
  );
}

function StoryRow({
  story,
  isSelected = false,
  onSelect,
}: {
  story: Story;
  isSelected?: boolean;
  onSelect: () => void;
}) {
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

  const config = statusConfig[story.status];

  return (
    <button
      onClick={onSelect}
      className={`group w-full text-left rounded-lg px-3 py-3 transition-all ${
        isSelected
          ? "bg-sky-500/15 border-2 border-sky-500/50 shadow-lg shadow-sky-500/10"
          : "bg-slate-900/40 border border-slate-800/60 hover:bg-slate-900/60 hover:border-slate-700"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-slate-50 leading-snug flex-1 line-clamp-2">
          {story.title}
        </h3>
        <div
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${config.bg} border ${config.border} text-[10px] ${config.text} font-medium flex-shrink-0`}
        >
          {config.icon}
        </div>
      </div>

      {story.description && (
        <p className="text-xs text-slate-400 line-clamp-1 leading-relaxed mb-2">
          {story.description}
        </p>
      )}

      <div className="flex items-center justify-between text-[10px] text-slate-500">
        <span className="font-mono">#{story.id}</span>
      </div>
    </button>
  );
}

function StoryPreview({ story }: { story: Story | null }) {
  if (!story) {
    return (
      <div className="flex-1 bg-slate-950/20 flex items-center justify-center">
        <div className="text-center">
          <ListTodo className="w-12 h-12 text-slate-700 mx-auto mb-3" />
          <p className="text-sm text-slate-500">
            Select a story to view details
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Click on any story from the list
          </p>
        </div>
      </div>
    );
  }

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
      icon: <Circle className="w-4 h-4" />,
      label: "Todo",
    },
    doing: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/40",
      text: "text-amber-300",
      icon: <Clock className="w-4 h-4" />,
      label: "In Progress",
    },
    done: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/40",
      text: "text-emerald-300",
      icon: <CheckCircle2 className="w-4 h-4" />,
      label: "Done",
    },
  };

  const config = statusConfig[story.status];

  return (
    <div className="flex-1 bg-slate-950/20 overflow-y-auto">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-3">
            <h1 className="text-2xl font-bold text-slate-50 leading-tight flex-1 mr-4">
              {story.title}
            </h1>
            <button className="text-slate-400 hover:text-slate-200 transition-colors p-2 rounded-lg hover:bg-slate-800/50">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-slate-500 font-mono">
              #{story.id}
            </span>
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${config.bg} border ${config.border} text-sm ${config.text} font-medium`}
            >
              {config.icon}
              <span>{config.label}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        {story.description && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-slate-300 mb-2">
              Description
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {story.description}
            </p>
          </div>
        )}

        {/* Details */}
        <div className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-300 mb-3">
              Details
            </h2>
            <div className="space-y-3">
              {story.roadmapItemId && (
                <div className="flex items-center gap-3">
                  <div className="w-24 text-xs text-slate-500 font-medium">
                    Phase:
                  </div>
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sm text-sky-300">
                      <Layers className="w-4 h-4" />
                      <span>
                        {story.roadmapItemTitle ||
                          `Phase ${story.roadmapItemId}`}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="w-24 text-xs text-slate-500 font-medium">
                  Status:
                </div>
                <div className="flex-1">
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${config.bg} border ${config.border} text-sm ${config.text} font-medium`}
                  >
                    {config.icon}
                    <span>{config.label}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-800/50">
            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-300 text-sm font-medium hover:bg-sky-500/20 transition-all">
                Edit Story
              </button>
              <button className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm font-medium hover:bg-red-500/20 transition-all">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
