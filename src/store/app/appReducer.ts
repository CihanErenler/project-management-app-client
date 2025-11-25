import { produce } from "immer";
import { type AppStateType } from "./appTypes";

const appReducer = (
  state: AppStateType,
  action: { type: string; action: any }
) => {
  return produce(state, (draft) => {});
};

export default appReducer;
