import axiosClient from "../../db/axios";

export const createProject = async (project: {
  title: string;
  description: string;
  prefix: string;
  userId: string;
}) => {
  const result = await axiosClient.post("/projects", { project });
  return result.data;
};

export const getAllProject = async () => {
  const results = await axiosClient.get("/projects");
  return results.data;
};

export const getProjectById = async () => {};
