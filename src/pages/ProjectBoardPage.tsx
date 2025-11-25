import { useState } from "react";
import {
  Plus,
  LayoutGrid,
  Circle,
  Clock,
  CheckCircle2,
  FlaskConical,
} from "lucide-react";
import {
  KanbanColumn,
  type Story,
  type StoryStatus,
  StoryCard,
} from "../components/kanban";
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable";

type Project = {
  id: number;
  name: string;
  description?: string;
};

type ProjectBoardPageProps = {};

const mockProject: Project = {
  id: 1,
  name: "AI Portfolio Chatbot",
  description:
    "Kanban board for tasks related to the AI chatbot and infra setup.",
};

const mockStories: Story[] = [
  {
    id: 1,
    title: "Create Hetzner server + non-root user",
    status: "done",
    roadmapItemTitle: "Setup Infra on Hetzner",
  },
  {
    id: 2,
    title: "Install Postgres + pgvector",
    status: "testing",
    roadmapItemTitle: "Setup Infra on Hetzner",
  },
  {
    id: 3,
    title: "Configure nginx reverse proxy + HTTPS",
    status: "doing",
    roadmapItemTitle: "Setup Infra on Hetzner",
  },
  {
    id: 4,
    title: "Design chat bubble + panel UI",
    status: "doing",
    roadmapItemTitle: "Build Chatbot Widget",
  },
  {
    id: 5,
    title: "Implement embed script for widget",
    status: "todo",
    roadmapItemTitle: "Build Chatbot Widget",
  },
  {
    id: 6,
    title: "Write unit tests for API endpoints",
    status: "todo",
    roadmapItemTitle: "Setup Infra on Hetzner",
  },
  {
    id: 7,
    title: "Deploy to production",
    status: "testing",
    roadmapItemTitle: "Build Chatbot Widget",
  },
];

export type Column = {
  id: StoryStatus;
  title: string;
  icon: React.ReactNode;
  accentColor: "slate" | "amber" | "purple" | "emerald";
};

// Fixed columns - not draggable
const COLUMNS: Column[] = [
  {
    id: "todo",
    title: "Todo",
    icon: <Circle className="w-4 h-4" />,
    accentColor: "slate",
  },
  {
    id: "doing",
    title: "In Progress",
    icon: <Clock className="w-4 h-4" />,
    accentColor: "amber",
  },
  {
    id: "testing",
    title: "In Testing",
    icon: <FlaskConical className="w-4 h-4" />,
    accentColor: "purple",
  },
  {
    id: "done",
    title: "Done",
    icon: <CheckCircle2 className="w-4 h-4" />,
    accentColor: "emerald",
  },
];

export default function ProjectBoardPage(_props: ProjectBoardPageProps) {
  const [stories, setStories] = useState<Story[]>(mockStories);
  const [activeStory, setActiveStory] = useState<Story | null>(null);

  // Get stories by column
  const getStoriesByStatus = (status: StoryStatus) =>
    stories.filter((story) => story.status === status);

  // Sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 8px movement required before drag starts
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag start
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const story = stories.find((s) => s.id === active.id);
    setActiveStory(story || null);
  };

  // Handle drag over - for real-time visual feedback
  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const activeStory = stories.find((s) => s.id === activeId);
    if (!activeStory) return;

    // Check if we're over a column
    const overColumn = COLUMNS.find((col) => col.id === overId);

    if (overColumn) {
      // Moving to a different column
      if (activeStory.status !== overColumn.id) {
        setStories((stories) =>
          stories.map((story) =>
            story.id === activeId ? { ...story, status: overColumn.id } : story
          )
        );
      }
    } else {
      // We're over another story - handle reordering
      const overStory = stories.find((s) => s.id === overId);
      if (overStory) {
        // If they're in different columns, move to that column
        if (activeStory.status !== overStory.status) {
          setStories((stories) =>
            stories.map((story) =>
              story.id === activeId
                ? { ...story, status: overStory.status }
                : story
            )
          );
        }

        // Reorder within the column
        const activeIndex = stories.findIndex((s) => s.id === activeId);
        const overIndex = stories.findIndex((s) => s.id === overId);

        if (activeIndex !== overIndex) {
          setStories((stories) => arrayMove(stories, activeIndex, overIndex));
        }
      }
    }
  };

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    setActiveStory(null);

    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const activeStory = stories.find((s) => s.id === activeId);
    if (!activeStory) return;

    // Check if we're over a column
    const overColumn = COLUMNS.find((col) => col.id === overId);

    if (overColumn) {
      // Final drop on a column
      if (activeStory.status !== overColumn.id) {
        setStories((stories) =>
          stories.map((story) =>
            story.id === activeId ? { ...story, status: overColumn.id } : story
          )
        );
        // TODO: Call API to update story status
      }
    } else {
      // Final drop on another story
      const overStory = stories.find((s) => s.id === overId);
      if (overStory) {
        const activeIndex = stories.findIndex((s) => s.id === activeId);
        const overIndex = stories.findIndex((s) => s.id === overId);

        if (activeIndex !== overIndex) {
          const reordered = arrayMove(stories, activeIndex, overIndex);
          setStories(reordered);
          // TODO: Call API to update story order
        }
      }
    }
  };

  const handleAddStory = () => {
    console.log("Add story");
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden">
        {/* Ambient background gradients */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-6 md:py-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                  <LayoutGrid className="w-5 h-5 text-emerald-400" />
                  Kanban Board
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Drag and drop stories between columns to update their status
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {COLUMNS.map((column) => {
                const columnStories = getStoriesByStatus(column.id);
                return (
                  <KanbanColumn
                    key={column.id}
                    column={column}
                    stories={columnStories}
                  />
                );
              })}
            </div>
          </section>
        </div>

        {/* Drag Overlay - shows preview of dragged card */}
        <DragOverlay dropAnimation={null}>
          {activeStory ? (
            <div className="opacity-60 rotate-2 scale-105">
              <StoryCard story={activeStory} />
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}
