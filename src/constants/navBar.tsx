import { ClipboardList, LayoutGrid, Map } from "lucide-react";

const NAV_BAR_ITEMS = [
  {
    label: "Roadmap",
    icon: <Map className="w-4 h-4" />,
    path: "roadmap",
  },
  {
    label: "Backlog",
    icon: <ClipboardList className="w-4 h-4" />,
    path: "backlog",
  },
  {
    label: "Kanban",
    icon: <LayoutGrid className="w-4 h-4" />,
    path: "board",
  },
];

export default NAV_BAR_ITEMS;
