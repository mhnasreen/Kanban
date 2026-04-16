import { GitHubBanner, Refine, WelcomePage } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
// import { RefineKbar } from "@refinedev/kbar";

import { useNotificationProvider } from "@refinedev/antd";
import "@refinedev/antd/dist/reset.css";

import { dataProvider, liveProvider } from "./providers/data";
import routerProvider, {
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { App as AntdApp } from "antd";

import { BrowserRouter, Route, Routes } from "react-router";
// import { ColorModeContextProvider } from "./contexts/color-mode";
import { authProvider } from "./providers/auth";
import {Home, ForgotPassword, Login, Register} from "./pages";


function App() {
  return (
    <BrowserRouter>
      <GitHubBanner />
      {/* <RefineKbarProvider> */}
        {/* <ColorModeContextProvider>   */}
          <AntdApp>
            <DevtoolsProvider>
              <Refine
                dataProvider={dataProvider}
                liveProvider={liveProvider}
                notificationProvider={useNotificationProvider}
                routerProvider={routerProvider}
                authProvider={authProvider}
                options={{
                  syncWithLocation: true,
                  warnWhenUnsavedChanges: true,
                  projectId: "FaOPm5-xQFSQZ-kRJQeD",
                  liveMode: "auto",
                }}
              >
                <Routes>
                  <Route index element={<WelcomePage />} />
                  <Route index element = {<Home />} />
                   <Route path = "/register" element = {<Register />} />
                  <Route path = "/login" element = {<Login />} />
                  <Route path = "/forgot-password" element= {<ForgotPassword />} />
                 
                </Routes>
                {/* <RefineKbar /> */}
                <UnsavedChangesNotifier />
                <DocumentTitleHandler />
              </Refine>
              <DevtoolsPanel />
            </DevtoolsProvider>
          </AntdApp>
        {/* </ColorModeContextProvider>
      </RefineKbarProvider> */}
    </BrowserRouter>
  );
}

export default App;
