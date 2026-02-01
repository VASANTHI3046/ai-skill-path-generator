import React, { useState, useEffect } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Sidebar from "./Sidebar";
import { Menu, Sun, Moon, LogOut, User, Settings, Zap, ChevronDown } from "lucide-react";

const AuthenticatedLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    
    setIsDarkMode(shouldBeDark);
    document.documentElement.setAttribute("data-theme", shouldBeDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme ? "dark" : "light");
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-base-100 flex">
      {/* Desktop Sidebar */}
      <Sidebar isOpen={true} />

      {/* Mobile Sidebar */}
      {isSidebarOpen && (
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          isMobile={true}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <nav className="navbar bg-base-100 border-b border-base-200 sticky top-0 z-40">
          <div className="flex-none lg:hidden">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="btn btn-ghost btn-square"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Logo (mobile only) */}
          <div className="flex-1 lg:hidden">
            <Link to="/dashboard" className="flex items-center gap-2 text-lg font-heading font-bold text-primary">
              <Zap className="w-5 h-5" />
              <span className="hidden sm:inline">ASPG</span>
            </Link>
          </div>

          {/* Spacer for desktop */}
          <div className="flex-1 hidden lg:block">
            <h1 className="text-lg font-heading font-semibold text-base-content/80">
              Welcome back, {user?.name?.split(" ")[0] || "Learner"}!
            </h1>
          </div>

          {/* Right Side Actions */}
          <div className="flex-none flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="btn btn-ghost btn-circle"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost gap-2"
              >
                <div className="avatar">
                  <div className="w-8 rounded-full ring ring-primary ring-offset-base-100 ring-offset-1">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} />
                    ) : (
                      <div className="bg-primary text-primary-content flex items-center justify-center text-sm font-medium">
                        {user?.name?.charAt(0) || "U"}
                      </div>
                    )}
                  </div>
                </div>
                <span className="hidden md:inline text-sm font-medium">
                  {user?.name?.split(" ")[0] || "User"}
                </span>
                <ChevronDown className="w-4 h-4 hidden md:block" />
              </div>

              <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box z-50 w-52 p-2 shadow-lg border border-base-200"
              >
                <li className="menu-title">
                  <span className="text-xs uppercase text-base-content/50">
                    {user?.email}
                  </span>
                </li>
                <li>
                  <Link to="/profile" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    Settings
                  </Link>
                </li>
                <div className="divider my-1"></div>
                <li>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-error hover:bg-error hover:text-error-content"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="container mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AuthenticatedLayout;
