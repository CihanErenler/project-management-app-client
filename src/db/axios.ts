import axios from "axios";
import { getFromLocalStorage } from "../utils/localStorage";

const axiosClient = axios.create({
  baseURL: "http://localhost:3000/api/v1",
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = getFromLocalStorage("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosClient;
