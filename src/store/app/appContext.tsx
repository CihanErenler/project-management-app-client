import { createContext, useReducer } from "react";
import { type AppContextType } from "./appTypes";
import initialAppState from "./appInitialState";
import appReducer from "./appReducer";
import createAppActions from "./appActions";

const AppContext = createContext<AppContextType | null>(null);

const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialAppState);
  const appActions = createAppActions(dispatch);
  return (
    <AppContext.Provider value={{ ...state, appActions }}>
      {children}
    </AppContext.Provider>
  );
};

export { AppContext, AppProvider };
