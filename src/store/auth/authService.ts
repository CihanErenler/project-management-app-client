import axiosClient from "../../db/axios";

export const registerUser = async (email: string, password: string) => {
  const response = await axiosClient.post("/auth/register", {
    email,
    password,
  });
  console.log(response);
  return response.data;
};

export const loginUser = async (email: string, password: string) => {
  const response = await axiosClient.post("/auth/login", { email, password });
  return response.data;
};
