import { memo, useContext } from "react";

import { Context } from "../../Context";

const Loading = ({ alwaysLoading = false }) => {
  const contextValues = useContext(Context);

  if (!alwaysLoading && contextValues?.loadingCounter <= 0) return null;
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex items-center justify-center h-screen w-full fixed inset-0 bg-surface/60 backdrop-blur-sm z-[9996]"
    >
      <div className="h-10 w-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
    </div>
  );
};

export default memo(Loading);
