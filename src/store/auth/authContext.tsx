import { createContext, useState } from "react";
import { type UserType, type AuthContextType } from "./authTypes";
import { loginUser, registerUser } from "./authService";
import { toast } from "sonner";
import type { AxiosError } from "axios";
import { setLocalStorage } from "../../utils/localStorage";

interface ErrorResponseType {
  message: string;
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

  const handleLogout = () => {};

  const handleSetRegisterError = (message: string | null) => {
    setRegisterError(message);
  };

  const handleSetLoginError = (message: string | null) => {
    setLoginError(message);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        registerError,
        loginError,
        handleLogin,
        handleLogout,
        handleRegister,
        handleSetRegisterError,
        handleSetLoginError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
