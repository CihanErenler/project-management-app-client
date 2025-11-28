import { createContext, useState } from "react";
import { type UserType, type AuthContextType } from "./authTypes";
import { checkAuth, loginUser, registerUser } from "./authService";
import { toast } from "sonner";
import type { AxiosError } from "axios";
import {
  setLocalStorage,
  removeFromLocalStorage,
} from "../../utils/localStorage";

interface ErrorResponseType {
  message: string;
  status?: string | number;
}

export const AuthContext = createContext<null | AuthContextType>(null);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserType | null>(null);
  const [registerError, setRegisterError] = useState<string | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);

  const handleLogin = async (email: string, password: string) => {
    try {
      const response = await loginUser(email, password);
      const { user, accessToken } = response;
      setLocalStorage("accessToken", accessToken);
      setToken(accessToken);
      setUser(user);
      return { success: true };
    } catch (error) {
      console.log(error);
      const errorMessage =
        (error as AxiosError<ErrorResponseType>).response?.data?.message ||
        "Something went wrong";
      setLoginError(errorMessage);
      return { success: false };
    }
  };

  const handleRegister = async (email: string, password: string) => {
    try {
      const response = await registerUser(email, password);
      toast.success(response.message);
      return { success: true };
    } catch (error) {
      const errorMessage =
        (error as AxiosError<ErrorResponseType>).response?.data?.message ||
        "Something went wrong";
      setRegisterError(errorMessage);
      return { success: false };
    }
  };

  const handleLogout = () => {
    removeFromLocalStorage("accessToken");
    setUser(null);
    toast.success("Logged out successfully!");
  };

  const handleSetRegisterError = (message: string | null) => {
    setRegisterError(message);
  };

  const handleSetLoginError = (message: string | null) => {
    setLoginError(message);
  };

  const handleCheckAuth = async (token: string) => {
    try {
      const response = await checkAuth(token);
      setUser(response.user);
      setToken(token);
      return { success: true };
    } catch (error) {
      console.log(error);
      return { success: false };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        registerError,
        loginError,
        handleLogin,
        handleLogout,
        handleRegister,
        handleSetRegisterError,
        handleSetLoginError,
        handleCheckAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
