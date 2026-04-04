import { useEffect } from "react";

import CssBaseline from "@mui/material/CssBaseline";

import { ConfigProvider } from "antd";
import { BrowserRouter } from "react-router-dom";

import { Provider } from "./Context";
import globalColors from "./helpers/colors";
import Router from "./Router";

const App = () => {
  useEffect(() => {
    Object.keys(globalColors).forEach((color) => {
      document.documentElement.style.setProperty(`--${color}`, globalColors[color]);
    });
  }, []);

  return (
    <BrowserRouter>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "Manrope",
            colorPrimary: globalColors.primaryColor,
            zIndexPopupBase: 9999,
          },
          components: {
            Button: {
              primaryColor: globalColors.primaryColor,
              defaultBg: globalColors.whiteColor,
              defaultHoverColor: globalColors.primaryColor,
              defaultHoverBorderColor: globalColors.primaryColor,
              defaultActiveBorderColor: globalColors.primaryColor,
              defaultActiveColor: globalColors.primaryColor,
            },
            Select: {
              zIndexPopup: 9999,
            },
            Tooltip: {
              zIndexPopup: 9999,
            },
            Pagination: {
              colorPrimary: globalColors.primaryColor,
              itemActiveBg: globalColors.primaryColor,
              colorTextActive: globalColors.whiteColor,
              itemLinkBg: globalColors.whiteColor,
              itemInputBg: globalColors.whiteColor,
              colorBgTextHover: globalColors.paginationHoverColor,
              colorText: "#333",
            },
          },
        }}
      >
        <Provider>
          <CssBaseline />
          <Router />
        </Provider>
      </ConfigProvider>
    </BrowserRouter>
  );
};

export default App;
