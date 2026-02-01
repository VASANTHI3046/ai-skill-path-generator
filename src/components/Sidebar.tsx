import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Map,
  TrendingUp,
  Calendar,
  Target,
  MessageSquare,
  Users,
  Folder,
  User,
  X,
} from "lucide-react";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, onClose, isMobile = false }) => {
  const location = useLocation();

  const navigationItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Skill Paths", path: "/skill-paths", icon: BookOpen },
    { label: "Roadmaps", path: "/roadmaps", icon: Map },
    { label: "Progress", path: "/progress", icon: TrendingUp },
    { label: "Daily Plan", path: "/daily-plan", icon: Calendar },
    { label: "Skill Gap", path: "/skill-gap", icon: Target },
    { label: "Interview Practice", path: "/interview", icon: MessageSquare },
    { label: "Community", path: "/community", icon: Users },
    { label: "Resources", path: "/resources", icon: Folder },
    { label: "Profile", path: "/profile", icon: User },
  ];

  const handleLinkClick = () => {
    if (isMobile && onClose) {
      onClose();
    }
  };

  if (!isOpen && !isMobile) {
    return null;
  }

  return (
    <aside
      className={`
        ${isMobile ? "fixed inset-0 z-50" : "hidden lg:block w-64 min-h-screen"}
        bg-base-200
      `}
    >
      {/* Mobile Overlay */}
      {isMobile && (
        <div
          className="absolute inset-0 bg-black/50"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Content */}
      <div
        className={`
          ${isMobile ? "relative w-64 h-full bg-base-200 shadow-xl" : ""}
          flex flex-col
        `}
      >
        {/* Mobile Header */}
        {isMobile && (
          <div className="flex items-center justify-between p-4 border-b border-base-300">
            <span className="font-heading font-bold text-lg text-primary">Menu</span>
            <button
              onClick={onClose}
              className="btn btn-ghost btn-circle btn-sm"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="menu menu-lg gap-1">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={handleLinkClick}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                      ${isActive
                        ? "bg-primary text-primary-content font-medium"
                        : "text-base-content/70 hover:bg-base-300 hover:text-base-content"
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-base-300">
          <div className="text-xs text-base-content/50 text-center">
            AI-Skill-Path-Generator
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
