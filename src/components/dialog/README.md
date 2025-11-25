# Dialog Components

Super simple dialog system with framer-motion animations. No context, no reducers - just React!

## Quick Start

```tsx
import { useState } from "react";
import ConfirmDialog from "./components/dialog/ConfirmDialog";

function YourComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Delete</button>

      <ConfirmDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Delete"
        description="Are you sure?"
        onConfirm={() => console.log("Deleted!")}
      />
    </>
  );
}
```

## Files

- **Dialog.tsx** - Base dialog wrapper with animations
- **ConfirmDialog.tsx** - Pre-built confirmation dialog
- **ExampleUsage.tsx** - Usage examples

See `DIALOG_USAGE.md` in the root for full documentation.
