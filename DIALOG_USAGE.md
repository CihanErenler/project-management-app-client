# Simple Dialog System

A clean, simple dialog system with framer-motion animations. No global state, no context - just components!

## Available Dialogs

### 1. `Dialog` - Base Dialog Wrapper

The main dialog component that wraps any content.

### 2. `ConfirmDialog` - Pre-built Confirmation Dialog

A ready-to-use confirmation dialog with title, description, and buttons.

### 3. `CreatePhaseDialog` - Form Dialog for Creating Phases

Dialog with form inputs for creating roadmap phases.

### 4. `CreateStoryDialog` - Form Dialog for Creating Stories

Dialog with form inputs for creating stories with status and phase assignment.

---

## Basic Usage - Confirmation Dialog

```tsx
import { useState } from "react";
import ConfirmDialog from "./components/dialog/ConfirmDialog";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = () => {
    console.log("Deleting...");
    // Your delete logic here
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Delete Item</button>

      <ConfirmDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Delete Item"
        description="Are you sure you want to delete this item? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
      />
    </>
  );
}
```

---

## Create Phase Dialog

Use this for creating roadmap phases:

```tsx
import { useState } from "react";
import CreatePhaseDialog from "./components/dialog/CreatePhaseDialog";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  const handleCreatePhase = (phase: { title: string; description: string }) => {
    console.log("Creating phase:", phase);
    // Add to your state, send to API, etc.
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Add Phase</button>

      <CreatePhaseDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleCreatePhase}
      />
    </>
  );
}
```

---

## Create Story Dialog

Use this for creating stories with status and phase assignment:

```tsx
import { useState } from "react";
import CreateStoryDialog from "./components/dialog/CreateStoryDialog";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  const phases = [
    { id: 1, title: "Setup Infrastructure" },
    { id: 2, title: "Build Features" },
    { id: 3, title: "Deploy" },
  ];

  const handleCreateStory = (story: {
    title: string;
    description: string;
    status: "todo" | "doing" | "done";
    roadmapItemId?: number;
  }) => {
    console.log("Creating story:", story);
    // Add to your state, send to API, etc.
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Add Story</button>

      <CreateStoryDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleCreateStory}
        roadmapPhases={phases}
      />
    </>
  );
}
```

---

## Custom Dialog Content

Use the base `Dialog` component for completely custom content:

```tsx
import { useState } from "react";
import Dialog from "./components/dialog/Dialog";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");

  const handleSave = () => {
    console.log("Saving:", name);
    setIsOpen(false);
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Custom</button>

      <Dialog isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="px-6 pt-6 pb-4 border-b border-slate-800/50">
          <h3 className="text-xl font-semibold text-slate-100">
            Custom Dialog
          </h3>
        </div>
        <div className="px-6 py-4 space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter something..."
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-100"
          />
        </div>
        <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-800/50 flex justify-end gap-3 rounded-b-xl">
          <button onClick={() => setIsOpen(false)}>Cancel</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </Dialog>
    </>
  );
}
```

---

## API Reference

### `Dialog`

**Props:**

- `isOpen` (boolean, required): Controls dialog visibility
- `onClose` (function, required): Called when backdrop is clicked
- `children` (ReactNode, required): Dialog content

### `ConfirmDialog`

**Props:**

- `isOpen` (boolean, required): Controls dialog visibility
- `onClose` (function, required): Called when cancelled or backdrop clicked
- `title` (string, required): Dialog title
- `description` (string, optional): Dialog description text
- `confirmText` (string, optional): Confirm button text (default: "Confirm")
- `cancelText` (string, optional): Cancel button text (default: "Cancel")
- `onConfirm` (function, required): Called when confirm button is clicked

### `CreatePhaseDialog`

**Props:**

- `isOpen` (boolean, required): Controls dialog visibility
- `onClose` (function, required): Called when dialog is closed
- `onSubmit` (function, required): Called with phase data `{ title: string, description: string }`

### `CreateStoryDialog`

**Props:**

- `isOpen` (boolean, required): Controls dialog visibility
- `onClose` (function, required): Called when dialog is closed
- `onSubmit` (function, required): Called with story data
- `roadmapPhases` (array, optional): Array of `{ id: number, title: string }` for phase selection

---

## Features

- ✅ **Simple** - Just local state, no context or reducers
- ✅ **Framer Motion animations** - Smooth fade and scale transitions
- ✅ **Flexible** - Use pre-built dialogs or fully custom content
- ✅ **Form validation** - Required fields with disabled submit states
- ✅ **Styled** - Matches your app's dark theme
- ✅ **TypeScript** - Fully typed
- ✅ **Click outside to close** - Backdrop click closes dialog

---

## Multiple Dialogs

Just use multiple state variables:

```tsx
function MyComponent() {
  const [firstOpen, setFirstOpen] = useState(false);
  const [secondOpen, setSecondOpen] = useState(false);

  return (
    <>
      <button onClick={() => setFirstOpen(true)}>Open First</button>

      <ConfirmDialog
        isOpen={firstOpen}
        onClose={() => setFirstOpen(false)}
        title="First Dialog"
        onConfirm={() => {
          setFirstOpen(false);
          setSecondOpen(true);
        }}
      />

      <CreatePhaseDialog
        isOpen={secondOpen}
        onClose={() => setSecondOpen(false)}
        onSubmit={(phase) => console.log(phase)}
      />
    </>
  );
}
```

See `FormDialogExamples.tsx` for complete working examples!
