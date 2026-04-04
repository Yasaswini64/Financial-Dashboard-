import React from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  Sun,
  Moon, // ✅ added
  Shield,
  Eye,
} from "lucide-react";

const Sidebar = ({
  currentRole,
  setCurrentRole,
  sidebarOpen,
  activePage,
  setActivePage,
  darkMode, // ✅ added
  setDarkMode, // ✅ added
}) => {
  // ✅ toggle theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div
      className={`fixed top-0 left-0 h-screen w-72 
      bg-white dark:bg-gray-900   /* ✅ dark support */
      border-r border-gray-200 dark:border-gray-700
      flex flex-col justify-between 
      transform transition-transform duration-300 z-40 
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* TOP */}
      <div className="p-5">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-500 text-white rounded-xl font-bold">
            F
          </div>

          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white text-sm">
              Finance Dashboard
            </h2>
          </div>
        </div>

        {/* MENU */}
        <div className="space-y-1">
          {/* Dashboard */}
          <div
            onClick={() => setActivePage("dashboard")}
            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm cursor-pointer ${
              activePage === "dashboard"
                ? "bg-purple-100 text-purple-600 font-medium"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <LayoutDashboard size={16} />
            Dashboard
          </div>

          {/* Transactions */}
          <div
            onClick={() => setActivePage("transactions")}
            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm cursor-pointer ${
              activePage === "transactions"
                ? "bg-purple-100 text-purple-600 font-medium"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <ArrowLeftRight size={16} />
            Transactions
          </div>

          {/* Insights */}
          <div
            onClick={() => setActivePage("insights")}
            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm cursor-pointer ${
              activePage === "insights"
                ? "bg-purple-100 text-purple-600 font-medium"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <Lightbulb size={16} />
            Insights
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="p-5 border-t border-gray-100 dark:border-gray-700">
        <p className="text-xs text-gray-400 mb-3">ROLE</p>

        {/* Role Toggle */}
        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-full p-1 mb-5">
          <button
            onClick={() => setCurrentRole("admin")}
            className={`flex items-center justify-center gap-1 flex-1 text-sm py-1 rounded-full ${
              currentRole === "admin"
                ? "bg-purple-600 text-white shadow"
                : "text-gray-600 dark:text-gray-300"
            }`}
          >
            <Shield size={14} />
            Admin
          </button>

          <button
            onClick={() => setCurrentRole("viewer")}
            className={`flex items-center justify-center gap-1 flex-1 text-sm py-1 rounded-full ${
              currentRole === "viewer"
                ? "bg-white dark:bg-gray-700 text-gray-700 dark:text-white shadow"
                : "text-gray-600 dark:text-gray-300"
            }`}
          >
            <Eye size={14} />
            Viewer
          </button>
        </div>

        {/* ✅ DARK MODE TOGGLE (updated your light section) */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-300">
          <div className="flex items-center gap-2">
            {darkMode ? <Moon size={16} /> : <Sun size={16} />}
            {darkMode ? "Dark" : "Light"}
          </div>

          <div
            onClick={toggleTheme}
            className="w-10 h-5 bg-gray-200 dark:bg-gray-600 rounded-full relative cursor-pointer"
          >
            <div
              className={`w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-all duration-300 ${
                darkMode ? "left-5" : "left-0.5"
              }`}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
