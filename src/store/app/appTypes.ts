export type ProjectType = {
  id: string | number;
  name: string;
  description: string;
  createdAt: Date;
  isActive: boolean;
};

export interface AppActionsType {
  selectProject: () => void;
}

export interface AppStateType {
  selectedProject: ProjectType | null;
}

export interface AppContextType extends AppStateType {
  appActions: AppActionsType;
}
