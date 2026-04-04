import { memo, useContext } from "react";

import { Loading3QuartersOutlined } from "@ant-design/icons";

import { Context } from "../../Context";

const Loading = ({ alwaysLoading = false }) => {
  const contextValues = useContext(Context);

  if (!alwaysLoading && contextValues?.loadingCounter <= 0) return null;
  return (
    <div className="flex items-center justify-center h-screen w-full absolute top-0 bg-white bg-opacity-5 backdrop-blur-sm z-9996">
      <Loading3QuartersOutlined className="animate-spin text-4xl text-primaryColor" />
    </div>
  );
};

export default memo(Loading);
