import { useState } from "react";
import { NavLink } from "react-router-dom";
import { HomeIcon, FolderIcon, UserIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false); 

  const links = [
    { name: "Overview", to: "/overview", icon: <HomeIcon className="w-5 h-5" /> },
    { name: "Projects", to: "/projects", icon: <FolderIcon className="w-5 h-5" /> },
    { name: "Profile Settings", to: "/profile-settings", icon: <UserIcon className="w-5 h-5" /> },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen bg-gray-900 dark:bg-black text-white z-50
          w-64 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:w-64
        `}
      >
        <h1 className="text-2xl font-bold p-6 md:p-4">Freelancer</h1>

        <nav className="flex-1 flex flex-col px-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `py-3 px-4 flex items-center gap-2 mb-2 rounded hover:bg-gray-700 ${
                  isActive ? "bg-gray-700 border-l-4 border-amber-500" : ""
                }`
              }
              onClick={() => setIsOpen(false)} 
            >
              {link.icon}
              <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {!isOpen && (
        <button
          className="fixed bottom-4 left-4 p-3 rounded-full bg-gray-800 text-white z-50 md:hidden"
          onClick={() => setIsOpen(true)}
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
