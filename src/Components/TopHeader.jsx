import { useState } from "react";
import { BellIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";

export default function TopHeader({ darkMode, setDarkMode }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "New project assigned",
    "Project 'Mobile App UI' deadline approaching",
    "Profile updated successfully",
  ];

  return (
    <header className="flex items-center justify-between bg-gray-100 bg-gray-900 dark:bg-black   p-4 shadow">
      <h1 className="text-xl font-bold text-white">
        Dashboard
      </h1>

      <div className="flex items-center space-x-4 relative">
        <button
  onClick={() => setDarkMode(!darkMode)}
  className="p-2 rounded-full bg-gray-300 dark:bg-gray-700"
>
  {darkMode ? <SunIcon className="h-6 w-6 text-yellow-400"/> : <MoonIcon className="h-6 w-6 text-gray-800"/>}
</button>


        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 relative hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            <BellIcon className="h-6 w-6 text-gray-800 dark:text-white" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-700 shadow-lg rounded-md overflow-hidden z-10">
              <div className="p-2">
                {notifications.map((note, index) => (
                  <p
                    key={index}
                    className="text-gray-800 dark:text-gray-200 text-sm p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded cursor-pointer"
                  >
                    {note}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
