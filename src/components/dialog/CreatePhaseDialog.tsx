import { useState } from "react";
import Dialog from "./Dialog";

type CreatePhaseDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (phase: { title: string; description: string }) => void;
};

const CreatePhaseDialog = ({
  isOpen,
  onClose,
  onSubmit,
}: CreatePhaseDialogProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) return;

    onSubmit({ title, description });
    setTitle("");
    setDescription("");
    onClose();
  };

  const handleClose = () => {
    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={handleClose}>
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-slate-800/50">
        <h3 className="text-xl font-semibold text-slate-100">
          Create New Phase
        </h3>
        <p className="text-sm text-slate-400 mt-1">
          Add a new roadmap phase to organize your stories
        </p>
      </div>

      {/* Content */}
      <div className="px-6 py-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Phase Title <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Setup Infrastructure"
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            autoFocus
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what this phase includes..."
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent resize-none"
            rows={3}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-800/50 flex items-center justify-end gap-3 rounded-b-xl">
        <button
          onClick={handleClose}
          className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800/60 border border-slate-700 rounded-lg hover:bg-slate-800 hover:text-slate-100 transition-all"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={!title.trim()}
          className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-sky-500 disabled:hover:to-sky-600"
        >
          Create Phase
        </button>
      </div>
    </Dialog>
  );
};

export default CreatePhaseDialog;
