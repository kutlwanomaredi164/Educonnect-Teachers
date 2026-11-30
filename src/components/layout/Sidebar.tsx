import React from "react";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardList,
  GraduationCap,
  TrendingUp,
  FileBarChart2,
  Bell,
  MessageSquare,
  UserCircle,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { usePortal } from "@/src/context/PortalContext";
import { PageKey } from "@/src/types/educonnect";
import { cn } from "@/src/lib/utils";

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onRequestLogout: () => void;
}

const NAV_ITEMS: { label: string; page: PageKey; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Dashboard", page: "dashboard", icon: LayoutDashboard },
  { label: "My Classes", page: "classes", icon: Users },
  { label: "Attendance", page: "attendance", icon: CalendarCheck },
  { label: "Assessments", page: "assessments", icon: ClipboardList },
  { label: "Marks", page: "marks", icon: GraduationCap },
  { label: "Progress Tracker", page: "progress", icon: TrendingUp },
  { label: "Reports", page: "reports", icon: FileBarChart2 },
  { label: "Notifications", page: "notifications", icon: Bell },
  { label: "Parent Communication", page: "communication", icon: MessageSquare },
  { label: "Profile", page: "profile", icon: UserCircle },
];

export function Sidebar({
  mobileOpen,
  onCloseMobile,
  onRequestLogout,
}: SidebarProps) {
  const {
    currentPage,
    navigate,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    notifications,
  } = usePortal();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const isNavActive = (page: PageKey) => {
    if (page === "classes" && (currentPage === "classes" || currentPage === "class-details" || currentPage === "learner-profile")) {
      return true;
    }
    return currentPage === page;
  };

  const handleSelect = (page: PageKey) => {
    navigate(page);
    onCloseMobile();
  };

  const renderSidebarBody = (collapsed: boolean, isMobile: boolean) => (
    <div className="flex h-full flex-col bg-white dark:bg-slate-900">
      {/* Brand Header */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-slate-200 dark:border-slate-800",
          collapsed && !isMobile ? "justify-center px-3" : "justify-between px-4"
        )}
      >
        <button
          type="button"
          onClick={() => handleSelect("dashboard")}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg cursor-pointer"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white shadow-xs">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              <path d="M8 7h8" />
              <path d="M8 11h6" />
            </svg>
          </div>
          {(!collapsed || isMobile) && (
            <span className="text-[17px] font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
              EduConnect
            </span>
          )}
        </button>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          !collapsed && (
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed(true)}
              className="hidden lg:inline-flex rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )
        )}
      </div>

      {/* Expand button when collapsed */}
      {collapsed && !isMobile && (
        <div className="flex justify-center border-b border-slate-200 py-2.5 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setIsSidebarCollapsed(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
            title="Expand sidebar"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-2.5 py-4" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isNavActive(item.page);
          const showUnread = item.page === "notifications" && unreadCount > 0;

          return (
            <button
              key={item.page}
              type="button"
              onClick={() => handleSelect(item.page)}
              title={collapsed && !isMobile ? item.label : undefined}
              className={cn(
                "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]",
                collapsed && !isMobile ? "justify-center px-2" : "justify-start",
                active
                  ? "bg-blue-50/90 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100"
              )}
            >
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0 transition-colors",
                  active
                    ? "text-[#2563EB] dark:text-blue-400"
                    : "text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-200"
                )}
              />
              {(!collapsed || isMobile) && (
                <span className="flex-1 truncate text-left whitespace-nowrap">
                  {item.label}
                </span>
              )}
              {showUnread && (!collapsed || isMobile) && (
                <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-[#2563EB] px-1.5 text-[11px] font-semibold tabular-nums text-white">
                  {unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Logout */}
      <div className="shrink-0 border-t border-slate-200 p-2.5 dark:border-slate-800">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onRequestLogout();
          }}
          title={collapsed && !isMobile ? "Logout" : undefined}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-700 dark:text-slate-400 dark:hover:bg-red-950/40 dark:hover:text-red-400 cursor-pointer",
            collapsed && !isMobile ? "justify-center px-2" : "justify-start"
          )}
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          {(!collapsed || isMobile) && (
            <span className="whitespace-nowrap">Logout</span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex lg:flex-col lg:shrink-0 border-r border-slate-200 dark:border-slate-800 transition-all duration-200",
          isSidebarCollapsed ? "w-[72px]" : "w-[252px]"
        )}
      >
        {renderSidebarBody(isSidebarCollapsed, false)}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 flex w-[272px] max-w-[85vw] flex-col border-r border-slate-200 shadow-xl dark:border-slate-800">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
