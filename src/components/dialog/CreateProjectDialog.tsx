import { useState } from "react";
import { X, Folder, AlertCircle } from "lucide-react";
import Dialog from "./Dialog";

type CreateProjectDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (project: {
    name: string;
    description: string;
    key: string;
  }) => void;
};

const CreateProjectDialog = ({
  isOpen,
  onClose,
  onSubmit,
}: CreateProjectDialogProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [key, setKey] = useState("");
  const [error, setError] = useState<string | null>(null);

  const generateKey = (projectName: string) => {
    return projectName
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 4);
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (!key || key === generateKey(name)) {
      setKey(generateKey(value));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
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

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      key: key.toUpperCase().trim(),
    });

    // Reset form
    setName("");
    setDescription("");
    setKey("");
    setError(null);
    onClose();
  };

  const handleClose = () => {
    setName("");
    setDescription("");
    setKey("");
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
            className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all"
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
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g., AI Portfolio Chatbot"
              className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all"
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
              className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all uppercase"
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
              className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3 py-2.5 text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all resize-none"
            />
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
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 text-white text-sm font-semibold px-4 py-2.5 hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 hover:scale-[1.02]"
            >
              Create Project
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 rounded-lg border border-slate-700/80 bg-slate-900/50 hover:bg-slate-900 text-slate-300 hover:text-slate-100 text-sm font-medium transition-all"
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
