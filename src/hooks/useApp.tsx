import { useContext } from "react";
import { AppContext } from "../store/app/appContext";

const useApp = () => {
  const context = useContext(AppContext);

  if (!context) throw Error("Please use context in the App Provider");

  return context;
};

export default useApp;
