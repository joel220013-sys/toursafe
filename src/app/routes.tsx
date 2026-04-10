import { createBrowserRouter } from "react-router";
import Landing from "./pages/Landing";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Navigation from "./pages/Navigation";
import Guides from "./pages/Guides";
import Translation from "./pages/Translation";
import AI from "./pages/AI";
import Emergency from "./pages/Emergency";
import Scam from "./pages/Scam";
import Assistant from "./pages/Assistant";
import Community from "./pages/Community";
import Authority from "./pages/Authority";
import Identity from "./pages/Identity";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/app",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "navigation", Component: Navigation },
      { path: "guides", Component: Guides },
      { path: "translation", Component: Translation },
      { path: "ai", Component: AI },
      { path: "emergency", Component: Emergency },
      { path: "scam", Component: Scam },
      { path: "assistant", Component: Assistant },
      { path: "community", Component: Community },
      { path: "authority", Component: Authority },
      { path: "identity", Component: Identity },
    ],
  },
]);
