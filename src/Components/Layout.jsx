import TopHeader from "./TopHeader";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function Layout({ darkMode, setDarkMode }) {
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopHeader darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="flex-1 overflow-auto p-6 bg-gray-100 dark:bg-gray-400">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
