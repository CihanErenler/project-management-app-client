import { useState } from "react";
import Dialog from "./Dialog";
import ConfirmDialog from "./ConfirmDialog";

// Example 1: Simple Confirmation Dialog
export function Example1() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
      >
        Delete Item
      </button>

      <ConfirmDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Delete Item"
        description="Are you sure you want to delete this item? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={() => console.log("Deleted!")}
      />
    </>
  );
}

// Example 2: Custom Dialog with Form
export function Example2() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");

  const handleSave = () => {
    console.log("Saving:", name);
    setIsOpen(false);
    setName("");
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600"
      >
        Add Item
      </button>

      <Dialog isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="px-6 pt-6 pb-4 border-b border-slate-800/50">
          <h3 className="text-xl font-semibold text-slate-100">Add New Item</h3>
        </div>
        <div className="px-6 py-4 space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Item name..."
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
          />
          <textarea
            placeholder="Description..."
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 resize-none"
            rows={3}
          />
        </div>
        <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-800/50 flex justify-end gap-3 rounded-b-xl">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800/60 border border-slate-700 rounded-lg hover:bg-slate-800 hover:text-slate-100 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg hover:from-sky-400 hover:to-sky-500 transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40"
          >
            Save
          </button>
        </div>
      </Dialog>
    </>
  );
}

// Example 3: Nested Dialogs
export function Example3() {
  const [firstOpen, setFirstOpen] = useState(false);
  const [secondOpen, setSecondOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setFirstOpen(true)}
        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        Show Multiple
      </button>

      <ConfirmDialog
        isOpen={firstOpen}
        onClose={() => setFirstOpen(false)}
        title="First Dialog"
        description="This is the first dialog. Click confirm to see another!"
        onConfirm={() => {
          setFirstOpen(false);
          setSecondOpen(true);
        }}
      />

      <ConfirmDialog
        isOpen={secondOpen}
        onClose={() => setSecondOpen(false)}
        title="Second Dialog"
        description="This is the second dialog appearing after the first!"
        onConfirm={() => console.log("Second confirmed!")}
      />
    </>
  );
}
