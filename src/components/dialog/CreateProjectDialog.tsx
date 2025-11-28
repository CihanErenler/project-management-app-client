import { useState } from "react";
import { X, Folder, AlertCircle, Tag } from "lucide-react";
import Dialog from "./Dialog";
import useApp from "../../hooks/useApp";
import useAuth from "../../hooks/useAuth";
import { toast } from "sonner";

type CreateProjectDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

const COLOR_PALETTE = [
  { name: "Sky", value: "#3b82f6" },
  { name: "Emerald", value: "#10b981" },
  { name: "Purple", value: "#8b5cf6" },
  { name: "Pink", value: "#ec4899" },
  { name: "Orange", value: "#f97316" },
  { name: "Red", value: "#ef4444" },
  { name: "Yellow", value: "#eab308" },
  { name: "Teal", value: "#14b8a6" },
];

const PREDEFINED_TAGS = [
  "Work",
  "Personal",
  "Side Project",
  "Learning",
  "Urgent",
  "Mobile",
  "Web",
  "Backend",
  "Frontend",
];

const CreateProjectDialog = ({ isOpen, onClose }: CreateProjectDialogProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [key, setKey] = useState("");
  const [status, setStatus] = useState<
    "planning" | "active" | "on-hold" | "completed" | "archived"
  >("planning");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [color, setColor] = useState(COLOR_PALETTE[0].value);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { appActions } = useApp();
  const { user, token } = useAuth();

  const generateKey = (projectName: string) => {
    return projectName
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 4);
  };

  const handleNameChange = (value: string) => {
    setTitle(value);
    if (!key || key === generateKey(title)) {
      setKey(generateKey(value));
    }
  };

  const handleToggleTag = (tag: string) => {
    if (tags.includes(tag)) {
      setTags(tags.filter((t) => t !== tag));
    } else {
      setTags([...tags, tag]);
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const trimmedTag = tagInput.trim();
      if (trimmedTag && !tags.includes(trimmedTag)) {
        setTags([...tags, trimmedTag]);
        setTagInput("");
      }
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError("Project name is required");
      return;
    }

    if (!key.trim()) {
      setError("Ticket prefix is required");
      return;
    }

    if (key.length < 2 || key.length > 10) {
      setError("Ticket prefix must be between 2 and 10 characters");
      return;
    }

    if (!user || !token) return;
    setIsLoading(true);
    try {
      const result = await appActions.handleCreateProject(
        title.trim(),
        description.trim(),
        key.toUpperCase().trim(),
        user.id.toString(),
        token,
        status,
        priority,
        tags,
        color
      );

      if (result.success) {
        toast.success("Project has been created");
        onClose();
      }

      // Reset form
    } catch (err) {
      setError("Failed to create project. Please try again.");
    }
  };

  const handleClose = () => {
    if (isLoading) return; // Prevent closing while loading
    setTitle("");
    setDescription("");
    setKey("");
    setStatus("planning");
    setPriority("medium");
    setTags([]);
    setTagInput("");
    setColor(COLOR_PALETTE[0].value);
    setError(null);
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={handleClose}>
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-br from-sky-500/20 to-sky-600/20 border border-sky-500/40 shadow-lg shadow-sky-500/20">
              <Folder className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-100">
                Create New Project
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Set up a new project to track your work
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            disabled={isLoading}
            className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Project Name */}
          <div className="space-y-2">
            <label
              htmlFor="project-name"
              className="block text-sm font-medium text-slate-300"
            >
              Project Name <span className="text-red-400">*</span>
            </label>
            <input
              id="project-name"
              type="text"
              value={title}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g., AI Portfolio Chatbot"
              disabled={isLoading}
              className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              autoFocus
            />
          </div>

          {/* Project Prefix */}
          <div className="space-y-2">
            <label
              htmlFor="project-prefix"
              className="block text-sm font-medium text-slate-300"
            >
              Ticket Prefix <span className="text-red-400">*</span>
            </label>
            <input
              id="project-prefix"
              type="text"
              value={key}
              onChange={(e) => setKey(e.target.value.toUpperCase())}
              placeholder="e.g., CHAT"
              maxLength={10}
              disabled={isLoading}
              className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all uppercase disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <p className="text-xs text-slate-500">
              Used for ticket identifiers (e.g., CHAT-1, CHAT-45). 2-10
              characters.
            </p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label
              htmlFor="project-description"
              className="block text-sm font-medium text-slate-300"
            >
              Description
            </label>
            <textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this project about?"
              rows={3}
              disabled={isLoading}
              className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          {/* Status & Priority */}
          <div className="grid grid-cols-2 gap-4">
            {/* Status */}
            <div className="space-y-2">
              <label
                htmlFor="project-status"
                className="block text-sm font-medium text-slate-300"
              >
                Status
              </label>
              <select
                id="project-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                disabled={isLoading}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 pl-3 pr-10 py-2.5 text-sm text-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%3E%3cpath%20d%3D%22M7%207l3%203%203-3%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.5em] bg-[right_0.5rem_center] bg-no-repeat"
              >
                <option value="planning">Planning</option>
                <option value="active">Active</option>
                <option value="on-hold">On Hold</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {/* Priority */}
            <div className="space-y-2">
              <label
                htmlFor="project-priority"
                className="block text-sm font-medium text-slate-300"
              >
                Priority
              </label>
              <select
                id="project-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                disabled={isLoading}
                className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 pl-3 pr-10 py-2.5 text-sm text-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%3E%3cpath%20d%3D%22M7%207l3%203%203-3%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.5em] bg-[right_0.5rem_center] bg-no-repeat"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Color */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">
              Color
            </label>
            <div className="flex gap-2">
              {COLOR_PALETTE.map((colorOption) => (
                <button
                  key={colorOption.value}
                  type="button"
                  onClick={() => setColor(colorOption.value)}
                  disabled={isLoading}
                  className={`h-8 w-8 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                    color === colorOption.value
                      ? "ring-2 ring-white/60 ring-offset-2 ring-offset-slate-950 scale-110"
                      : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: colorOption.value }}
                  title={colorOption.name}
                />
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">
              Tags
            </label>
            <div className="space-y-3">
              {/* Predefined Tags */}
              <div className="flex flex-wrap gap-2">
                {PREDEFINED_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleToggleTag(tag)}
                    disabled={isLoading}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                      tags.includes(tag)
                        ? "bg-sky-500/20 border border-sky-500/60 text-sky-300"
                        : "bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:bg-slate-800 hover:text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </button>
                ))}
              </div>

              {/* Selected Tags (including custom ones) */}
              {tags.some((tag) => !PREDEFINED_TAGS.includes(tag)) && (
                <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-800">
                  <span className="text-xs text-slate-500 w-full mb-1">
                    Custom tags:
                  </span>
                  {tags
                    .filter((tag) => !PREDEFINED_TAGS.includes(tag))
                    .map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/40 text-purple-300 text-xs font-medium"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          disabled={isLoading}
                          className="hover:text-purple-100 transition-colors disabled:cursor-not-allowed"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                </div>
              )}

              {/* Custom Tag Input */}
              <div className="space-y-1">
                <input
                  id="project-tags"
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  placeholder="Type a custom tag and press Enter"
                  disabled={isLoading}
                  className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <p className="text-xs text-slate-500">
                  Add custom tags by typing and pressing Enter
                </p>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-lg border border-red-500/60 bg-red-500/10 px-4 py-3 flex items-start gap-3">
              <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-200">{error}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 text-white text-sm font-semibold px-4 py-2.5 hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:from-sky-500 disabled:hover:to-sky-600"
            >
              {isLoading ? "Creating..." : "Create Project"}
            </button>
            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              className="px-4 py-2.5 rounded-lg border border-slate-700/80 bg-slate-900/50 hover:bg-slate-900 text-slate-300 hover:text-slate-100 text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-900/50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Dialog>
  );
};

export default CreateProjectDialog;
