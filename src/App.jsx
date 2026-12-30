import { useEffect } from "react";

import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";

import { Provider } from "./Context";
import globalColors from "./helpers/colors";
import { queryClient } from "./helpers/queries";
import Router from "./Router";

const App = () => {
  useEffect(() => {
    Object.keys(globalColors).forEach((color) => {
      document.documentElement.style.setProperty(`--${color}`, globalColors[color]);
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Provider>
          <Router />
        </Provider>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
