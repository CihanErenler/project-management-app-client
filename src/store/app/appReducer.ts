import { produce } from "immer";
import { type AppStateType } from "./appTypes";
import appActionTypes from "./appActionTypes";

const appReducer = (
  state: AppStateType,
  action: { type: string; payload: any }
) => {
  return produce(state, (draft) => {
    switch (action.type) {
      case appActionTypes.ADD_NEW_PROJECT: {
        draft.projects.unshift(action.payload);
        break;
      }
      case appActionTypes.SET_PROJECTS: {
        draft.projects = action.payload;
        break;
      }
    }
  });
};

export default appReducer;
