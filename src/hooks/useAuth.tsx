import { useContext } from "react";
import { AuthContext } from "../store/auth/authContext";

const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) throw Error("Please use AuthContext in a AuthProvider");

  return context;
};

export default useAuth;
