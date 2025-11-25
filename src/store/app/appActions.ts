import React from "react";

const createAppActions = (
  dispatch: React.Dispatch<{ type: string; action: any }>
) => {
  return {
    selectProject: () => {},
  };
};

export default createAppActions;
