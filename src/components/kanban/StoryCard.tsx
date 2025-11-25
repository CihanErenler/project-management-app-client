import {
  GripVertical,
  Map,
  Circle,
  Clock,
  CheckCircle2,
  FlaskConical,
} from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export type StoryStatus = "todo" | "doing" | "testing" | "done";

export type Story = {
  id: number;
  title: string;
  description?: string;
  status: StoryStatus;
  roadmapItemTitle?: string;
};

const StoryCard = ({ story }: { story: Story }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: story.id,
    data: {
      type: "Story",
      story,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const statusColors = {
    todo: {
      bg: "bg-slate-500/10",
      border: "border-slate-500/40",
      text: "text-slate-400",
    },
    doing: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/40",
      text: "text-amber-300",
    },
    testing: {
      bg: "bg-purple-500/10",
      border: "border-purple-500/40",
      text: "text-purple-300",
    },
    done: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/40",
      text: "text-emerald-300",
    },
  };

  const currentStatusColor = statusColors[story.status];

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="h-24 rounded-xl border-2 border-dashed border-sky-500/50 bg-sky-500/5"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        cursor: isDragging ? "grabbing" : "grab",
      }}
      {...attributes}
      {...listeners}
      className="group relative w-full text-left rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-950/90 border border-slate-800/80 hover:border-slate-700 px-4 py-3 transition-all shadow-lg hover:shadow-xl"
    >
      {/* Drag handle indicator */}
      <div className="absolute left-1.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity">
        <GripVertical className="w-3 h-3 text-slate-500" />
      </div>

      <div className="pl-2">
        {story.roadmapItemTitle && (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/40 text-[10px] text-sky-300 font-medium mb-2">
            <Map className="w-3 h-3" />
            {story.roadmapItemTitle}
          </div>
        )}
        <h3 className="text-sm font-semibold text-slate-50 mb-1 leading-snug">
          {story.title}
        </h3>
        {story.description && (
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">
            {story.description}
          </p>
        )}

        {/* Status badge and ID */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800/50">
          <div
            className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md ${currentStatusColor.bg} border ${currentStatusColor.border} text-[10px] ${currentStatusColor.text} font-medium`}
          >
            {story.status === "todo" && <Circle className="w-3 h-3" />}
            {story.status === "doing" && <Clock className="w-3 h-3" />}
            {story.status === "testing" && <FlaskConical className="w-3 h-3" />}
            {story.status === "done" && <CheckCircle2 className="w-3 h-3" />}
            <span className="capitalize">{story.status}</span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">
            #{story.id}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;
