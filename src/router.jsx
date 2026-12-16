import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import StartPage from "./pages/StartPage/StartPage";
import SettingsPage from "./pages/SettingsPage/SettingsPage";
import ResultsTablePage from "./pages/ResultsTablePage/ResultsTablePage";
import UserProfilePage from "./pages/UserProfilePage/UserProfilePage";
import GamePage from "./pages/GamePage/GamePage";
import ResultsPage from "./pages/ResultsPage/ResultsPage";
import GdprPage from "./pages/GdprPage/GdprPage";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";

// Динамічні маршрути працюють з id гравця: /users/:userId, /users/:userId/game, ...
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <StartPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "users", element: <ResultsTablePage /> },
      { path: "users/:userId", element: <UserProfilePage /> },
      { path: "users/:userId/game", element: <GamePage /> },
      { path: "users/:userId/results", element: <ResultsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  // Практика з GDPR: окрема сторінка без каркаса гри.
  { path: "/gdpr", element: <GdprPage /> },
]);
