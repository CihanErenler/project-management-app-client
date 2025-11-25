import { useState } from "react";
import CreatePhaseDialog from "./CreatePhaseDialog";
import CreateStoryDialog from "./CreateStoryDialog";

// Example: Using CreatePhaseDialog
export function PhaseDialogExample() {
  const [isOpen, setIsOpen] = useState(false);

  const handleCreatePhase = (phase: { title: string; description: string }) => {
    console.log("New phase created:", phase);
    // Your logic here: add phase to state, send to API, etc.
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600"
      >
        Add Phase
      </button>

      <CreatePhaseDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleCreatePhase}
      />
    </>
  );
}

// Example: Using CreateStoryDialog
export function StoryDialogExample() {
  const [isOpen, setIsOpen] = useState(false);

  // Mock phases data
  const phases = [
    { id: 1, title: "Setup Infrastructure" },
    { id: 2, title: "Build Features" },
    { id: 3, title: "Testing & QA" },
  ];

  const handleCreateStory = (story: {
    title: string;
    description: string;
    status: "todo" | "doing" | "done";
    roadmapItemId?: number;
  }) => {
    console.log("New story created:", story);
    // Your logic here: add story to state, send to API, etc.
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600"
      >
        Add Story
      </button>

      <CreateStoryDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleCreateStory}
        roadmapPhases={phases}
      />
    </>
  );
}

// Example: Complete workflow with both dialogs
export function CompleteWorkflowExample() {
  const [phases, setPhases] = useState([
    { id: 1, title: "Setup Infrastructure" },
    { id: 2, title: "Build Features" },
  ]);

  const [stories, setStories] = useState<
    Array<{
      id: number;
      title: string;
      description: string;
      status: "todo" | "doing" | "done";
      roadmapItemId?: number;
    }>
  >([]);

  const [isPhaseDialogOpen, setIsPhaseDialogOpen] = useState(false);
  const [isStoryDialogOpen, setIsStoryDialogOpen] = useState(false);

  const handleCreatePhase = (phase: { title: string; description: string }) => {
    const newPhase = {
      id: Date.now(),
      ...phase,
    };
    setPhases([...phases, newPhase]);
  };

  const handleCreateStory = (story: {
    title: string;
    description: string;
    status: "todo" | "doing" | "done";
    roadmapItemId?: number;
  }) => {
    const newStory = {
      id: Date.now(),
      ...story,
    };
    setStories([...stories, newStory]);
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex gap-3">
        <button
          onClick={() => setIsPhaseDialogOpen(true)}
          className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600"
        >
          Add Phase ({phases.length})
        </button>
        <button
          onClick={() => setIsStoryDialogOpen(true)}
          className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600"
        >
          Add Story ({stories.length})
        </button>
      </div>

      <CreatePhaseDialog
        isOpen={isPhaseDialogOpen}
        onClose={() => setIsPhaseDialogOpen(false)}
        onSubmit={handleCreatePhase}
      />

      <CreateStoryDialog
        isOpen={isStoryDialogOpen}
        onClose={() => setIsStoryDialogOpen(false)}
        onSubmit={handleCreateStory}
        roadmapPhases={phases}
      />

      {/* Display created items */}
      <div className="mt-6 text-slate-200">
        <h3 className="font-bold mb-2">Created Phases:</h3>
        <ul className="space-y-1">
          {phases.map((p) => (
            <li key={p.id} className="text-sm">
              - {p.title}
            </li>
          ))}
        </ul>

        <h3 className="font-bold mb-2 mt-4">Created Stories:</h3>
        <ul className="space-y-1">
          {stories.map((s) => (
            <li key={s.id} className="text-sm">
              - {s.title} ({s.status})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
