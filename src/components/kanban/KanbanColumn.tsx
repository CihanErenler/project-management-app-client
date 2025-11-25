import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Column } from "../../pages/ProjectBoardPage";
import type { Story } from "./StoryCard";
import StoryCard from "./StoryCard";

export type KanbanColumnProps = {
  column: Column;
  stories: Story[];
};

function KanbanColumn({ column, stories }: KanbanColumnProps) {
  const { title, icon, accentColor } = column;

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
  });

  const colorClasses = {
    slate: {
      border: "border-slate-700/80",
      iconBg: "bg-slate-500/10",
      iconBorder: "border-slate-500/40",
      iconText: "text-slate-400",
      countBg: "bg-slate-800/80",
      hoverBorder: "border-slate-600",
      hoverRing: "ring-slate-500/50",
    },
    amber: {
      border: "border-amber-500/40",
      iconBg: "bg-amber-500/10",
      iconBorder: "border-amber-500/40",
      iconText: "text-amber-300",
      countBg: "bg-amber-500/10",
      hoverBorder: "border-amber-500/60",
      hoverRing: "ring-amber-500/50",
    },
    purple: {
      border: "border-purple-500/40",
      iconBg: "bg-purple-500/10",
      iconBorder: "border-purple-500/40",
      iconText: "text-purple-300",
      countBg: "bg-purple-500/10",
      hoverBorder: "border-purple-500/60",
      hoverRing: "ring-purple-500/50",
    },
    emerald: {
      border: "border-emerald-500/40",
      iconBg: "bg-emerald-500/10",
      iconBorder: "border-emerald-500/40",
      iconText: "text-emerald-300",
      countBg: "bg-emerald-500/10",
      hoverBorder: "border-emerald-500/60",
      hoverRing: "ring-emerald-500/50",
    },
  };

  const colors = colorClasses[accentColor];

  return (
    <div
      ref={setNodeRef}
      className={`rounded-2xl border ${
        isOver ? colors.hoverBorder : colors.border
      } bg-gradient-to-br from-slate-900/60 to-slate-950/60 p-4 flex flex-col backdrop-blur-sm shadow-xl transition-all min-h-[500px] ${
        isOver ? `ring-2 ${colors.hoverRing}` : ""
      }`}
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/50">
        <div className="flex items-center gap-2">
          <div
            className={`inline-flex items-center justify-center h-8 w-8 rounded-lg ${colors.iconBg} border ${colors.iconBorder} ${colors.iconText}`}
          >
            {icon}
          </div>
          <span className="text-sm font-semibold text-slate-200">{title}</span>
        </div>
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${colors.countBg} text-slate-300 border ${colors.iconBorder}`}
        >
          {stories.length}
        </span>
      </div>

      <div className="flex-1 space-y-3">
        {stories.length === 0 ? (
          <div
            className={`flex items-center justify-center h-32 rounded-xl border-2 border-dashed ${
              isOver ? colors.hoverBorder : "border-slate-800/50"
            } bg-slate-900/20 transition-colors`}
          >
            <p className="text-xs text-slate-500 italic">
              {isOver ? "Drop here" : "No stories yet"}
            </p>
          </div>
        ) : (
          <SortableContext
            items={stories.map((s) => s.id)}
            strategy={verticalListSortingStrategy}
          >
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </SortableContext>
        )}
      </div>
    </div>
  );
}

export default KanbanColumn;
