export type ProjectType = {
  id: string | number;
  title: string;
  description: string;
  prefix?: string;
  createdAt: Date;
  isActive: boolean;
  status: "planning" | "active" | "on-hold" | "completed" | "archived";
  priority: "low" | "medium" | "high";
  tags: string[];
  color: string;
};

type SuccessType = {
  success: boolean;
};

export interface AppActionsType {
  selectProject: () => void;
  handleGetProjects: () => Promise<SuccessType>;
  handleCreateProject: (
    title: string,
    description: string,
    prefix: string,
    userId: string,
    status: string,
    priority: string,
    tags: string[],
    color: string
  ) => Promise<SuccessType>;
}

export interface AppStateType {
  projects: ProjectType[];
  selectedProject: ProjectType | null;
}

export interface AppContextType extends AppStateType {
  appActions: AppActionsType;
}
