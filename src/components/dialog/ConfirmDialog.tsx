import Dialog from "./Dialog";

type ConfirmDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
};

const ConfirmDialog = ({
  isOpen,
  onClose,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
}: ConfirmDialogProps) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose}>
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-slate-800/50">
        <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
      </div>

      {/* Content */}
      {description && (
        <div className="px-6 py-4">
          <p className="text-sm text-slate-400 leading-relaxed">
            {description}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-800/50 flex items-center justify-end gap-3 rounded-b-xl">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800/60 border border-slate-700 rounded-lg hover:bg-slate-800 hover:text-slate-100 transition-all"
        >
          {cancelText}
        </button>
        <button
          onClick={handleConfirm}
          className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40"
        >
          {confirmText}
        </button>
      </div>
    </Dialog>
  );
};

export default ConfirmDialog;
