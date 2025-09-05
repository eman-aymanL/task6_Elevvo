import { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout";
import Projects from "./Pages/Projects";
import Overview from "./Pages/Overview";
import ProfileSettings from "./Pages/ProfileSettings";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout darkMode={darkMode} setDarkMode={setDarkMode} />,
      children: [
        { index: true, element: <Overview /> },
        { path: "overview", element: <Overview /> },
        { path: "projects", element: <Projects /> },
        { path: "profile-settings", element: <ProfileSettings /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
