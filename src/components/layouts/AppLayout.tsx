import { Outlet } from "react-router";
import AppHeader from "../AppHeader";

type Project = {
  id: number;
  name: string;
  description?: string;
};

const mockProjects: Project[] = [
  { id: 1, name: "AI Portfolio Chatbot" },
  { id: 2, name: "Personal Project Manager" },
  { id: 3, name: "Hetzner Deployment Playbook" },
];

const mockProject: Project = {
  id: 1,
  name: "AI Portfolio Chatbot",
  description:
    "Kanban board for tasks related to the AI chatbot and infra setup.",
};

const AppLayout = () => {
  return (
    <div>
      <AppHeader
        currentProject={mockProject}
        projects={mockProjects}
        userEmail="demo@cihanapps.dev"
        onProjectChange={(projectId) => {
          console.log("Switch to project:", projectId);
        }}
        onLogout={() => {
          console.log("Logout");
        }}
      />
      <Outlet />
    </div>
  );
};

export default AppLayout;
