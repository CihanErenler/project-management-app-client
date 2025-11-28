export type UserType = {
  id: string | number;
  email: string;
};

export type SuccessType = {
  success: boolean;
};

export interface AuthActionType {
  handleLogin: (email: string, password: string) => Promise<SuccessType>;
  handleRegister: (email: string, password: string) => Promise<SuccessType>;
  handleLogout: () => void;
  handleSetRegisterError: (message: string | null) => void;
  handleSetLoginError: (message: string | null) => void;
  handleCheckAuth: (token: string) => Promise<SuccessType>;
}

export interface AuthContextType extends AuthActionType {
  user: UserType | null;
  registerError: string | null;
  loginError: string | null;
  token: string | null;
}
