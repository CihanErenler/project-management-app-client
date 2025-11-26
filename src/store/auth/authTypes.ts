export type UserType = {
  id: string | number;
  email: string;
};

export interface AuthActionType {
  handleLogin: (
    email: string,
    password: string
  ) => Promise<{ success: boolean }>;
  handleRegister: (
    email: string,
    password: string
  ) => Promise<{
    success: boolean;
  }>;
  handleLogout: () => void;
  handleSetRegisterError: (message: string | null) => void;
  handleSetLoginError: (message: string | null) => void;
}

export interface AuthContextType extends AuthActionType {
  user: UserType | null;
  registerError: string | null;
  loginError: string | null;
}
