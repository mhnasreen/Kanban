import { Authenticated, GitHubBanner, Refine} from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import { useNotificationProvider } from "@refinedev/antd";
import "@refinedev/antd/dist/reset.css";

import { dataProvider, liveProvider } from "./providers/data";
import routerProvider, {
  CatchAllNavigate,
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { App as AntdApp } from "antd";
import Layout from "./components/layout";

import { BrowserRouter, Outlet, Route, Routes } from "react-router";
// import { ColorModeContextProvider } from "./contexts/color-mode";
import { authProvider } from "./providers/auth";

import {Home, ForgotPassword, Login, Register} from "./pages";


function App() {
  return (
    <BrowserRouter>
      <GitHubBanner />
      <RefineKbarProvider>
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
                  
                 
                   <Route path = "/register" element = {<Register />} />
                  <Route path = "/login" element = {<Login />} />
                  <Route path = "/forgot-password" element= {<ForgotPassword />} />
                 
// If authenticated ? login : Layout 
                 <Route 
                 element={<Authenticated 
                 key = "authenticated-layout"
                  fallback={<CatchAllNavigate to = "/login" />}
                  
                  >
                     <Layout>
                      <Outlet  />
                    </Layout>
                    </Authenticated>
                 }>
                  <Route index element = {<Home />} />
                  </Route>
                </Routes>
                <RefineKbar />
                <UnsavedChangesNotifier />
                <DocumentTitleHandler />
              </Refine>
              <DevtoolsPanel />
            </DevtoolsProvider>
          </AntdApp>
        {/* </ColorModeContextProvider>
      </RefineKbarProvider> */}
        </RefineKbarProvider> 
    </BrowserRouter>
  );
}

export default App;
