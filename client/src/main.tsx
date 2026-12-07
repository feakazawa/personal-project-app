import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { CleaningTeams } from "./pages/CleaningTeams.tsx";
import Layout from "./components/Layout.tsx";
import { CreateTeams } from "./pages/CreateTeams.tsx";
import { EditTeams } from "./pages/EditTeams.tsx";
import { TeamProvider } from "./context/TeamContext.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: "teams",
        element: <CleaningTeams />,
      },
      {
        path: "teams/create",
        element: <CreateTeams />,
      },
      {
        path: "teams/edit/:idTeam",
        element: <EditTeams />,
      },

      // {
      //   path: "*",
      //   element: <NotFound />,
      // },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <TeamProvider>
    <RouterProvider router={router} />
  </TeamProvider>,
);
