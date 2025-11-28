import React from "react";
import { createProject, getAllProject } from "./appService";
import appActionTypes from "./appActionTypes";

const createAppActions = (
  dispatch: React.Dispatch<{ type: string; payload: any }>
) => {
  return {
    selectProject: () => {},
    handleGetProjects: async () => {
      try {
        const results = await getAllProject();
        dispatch({ type: appActionTypes.SET_PROJECTS, payload: results });
        return { success: true };
      } catch (error) {
        console.error(error);
        return { success: false };
      }
    },
    handleCreateProject: async (
      title: string,
      description: string,
      prefix: string,
      userId: string,
      status: string,
      priority: string,
      tags: string[],
      color: string
    ) => {
      const project = {
        title,
        description,
        prefix: prefix || "",
        userId,
        status,
        priority,
        tags,
        color,
      };

      try {
        const result = await createProject(project);
        const newProject = { ...project, id: result.id };
        dispatch({ type: appActionTypes.ADD_NEW_PROJECT, payload: newProject });
        return { success: true };
      } catch (error) {
        console.error(error);
        return { success: false };
      }
    },
  };
};

export default createAppActions;
