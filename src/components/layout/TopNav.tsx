import React, { useMemo, useRef, useState, useEffect } from "react";
import {
  Search,
  Plus,
  Bell,
  Menu,
  Moon,
  Sun,
  CalendarCheck,
  ClipboardList,
  GraduationCap,
  MessageSquare,
  UserCircle,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { usePortal } from "@/src/context/PortalContext";
import { TEACHER_PROFILE } from "@/src/data/mockData";
import { Button } from "@/src/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { TeacherAvatar } from "@/src/components/common/TeacherAvatar";

interface TopNavProps {
  onOpenMobileSidebar: () => void;
  onRequestLogout: () => void;
}

export function TopNav({ onOpenMobileSidebar, onRequestLogout }: TopNavProps) {
  const {
    navigate,
    learners,
    classes,
    assessments,
    notifications,
    markNotificationRead,
    isDarkMode,
    toggleDarkMode,
  } = usePortal();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const unreadNotifications = notifications.filter((n) => !n.read);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { learners: [], classes: [], assessments: [] };

    return {
      learners: learners
        .filter(
          (l) =>
            l.name.toLowerCase().includes(q) ||
            l.className.toLowerCase().includes(q) ||
            l.studentNumber.toLowerCase().includes(q)
        )
        .slice(0, 4),
      classes: classes
        .filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.subject.toLowerCase().includes(q)
        )
        .slice(0, 3),
      assessments: assessments
        .filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.className.toLowerCase().includes(q)
        )
        .slice(0, 3),
    };
  }, [searchQuery, learners, classes, assessments]);

  const hasResults =
    searchResults.learners.length > 0 ||
    searchResults.classes.length > 0 ||
    searchResults.assessments.length > 0;

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6 dark:border-slate-800 dark:bg-slate-900/95">
      {/* Left: Mobile Trigger & Search Bar */}
      <div className="flex flex-1 items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div ref={searchRef} className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchOpen(true);
            }}
            placeholder="Search learners, classes, assessments..."
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/80 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-950"
          />

          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-11 z-50 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              {!hasResults ? (
                <p className="px-3 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                  No matching learners, classes, or assessments found.
                </p>
              ) : (
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {searchResults.learners.length > 0 && (
                    <div>
                      <p className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">
                        Learners
                      </p>
                      {searchResults.learners.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => {
                            navigate("learner-profile", { learnerId: l.id, classId: l.classId });
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <span className="font-medium text-slate-900 dark:text-slate-100">
                            {l.name}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {l.className} · {l.currentAverage}%
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.classes.length > 0 && (
                    <div>
                      <p className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">
                        Classes
                      </p>
                      {searchResults.classes.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            navigate("class-details", { classId: c.id });
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <span className="font-medium text-slate-900 dark:text-slate-100">
                            {c.name}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {c.learnerCount} Learners
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.assessments.length > 0 && (
                    <div>
                      <p className="px-2.5 py-1 text-[11px] font-semibold text-slate-400">
                        Assessments
                      </p>
                      {searchResults.assessments.map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => {
                            navigate("marks", { assessmentId: a.id, classId: a.classId });
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <span className="truncate font-medium text-slate-900 dark:text-slate-100">
                            {a.title}
                          </span>
                          <span className="ml-2 shrink-0 text-xs text-slate-500 dark:text-slate-400">
                            {a.className}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Quick Actions, Notifications Bell, Theme Toggle, Profile Avatar */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Quick Actions */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" className="h-9 gap-1.5 px-3">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Quick Actions</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-80" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel>Teacher Shortcuts</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate("attendance")}>
              <CalendarCheck className="h-4 w-4 text-[#2563EB]" />
              <span>Take Attendance</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("assessments")}>
              <ClipboardList className="h-4 w-4 text-[#10B981]" />
              <span>Create Assessment</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("marks")}>
              <GraduationCap className="h-4 w-4 text-[#2563EB]" />
              <span>Enter Marks</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("communication")}>
              <MessageSquare className="h-4 w-4 text-[#10B981]" />
              <span>Message Parents</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Dark / Light Mode Toggle */}
        <button
          type="button"
          onClick={toggleDarkMode}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Notifications Bell */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifications.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold tabular-nums text-white">
                  {unreadNotifications.length}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Notifications
              </span>
              <button
                type="button"
                onClick={() => navigate("notifications")}
                className="text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400 cursor-pointer"
              >
                View all
              </button>
            </div>
            <DropdownMenuSeparator />
            {notifications.slice(0, 3).map((item) => (
              <DropdownMenuItem
                key={item.id}
                onClick={() => {
                  markNotificationRead(item.id);
                  if (item.targetPage) {
                    navigate(item.targetPage, { learnerId: item.learnerId });
                  } else {
                    navigate("notifications");
                  }
                }}
                className="flex flex-col items-start gap-1 py-2.5"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {item.title}
                  </span>
                  {!item.read && (
                    <span className="text-[10px] font-semibold text-[#2563EB] dark:text-blue-400 shrink-0">
                      New
                    </span>
                  )}
                </div>
                <span className="line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                  {item.description}
                </span>
                <span className="text-[11px] text-slate-400">{item.timestamp}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Teacher Profile Avatar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 text-left transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              aria-label="Teacher profile menu"
            >
              <TeacherAvatar size="sm" />
              <div className="hidden md:flex flex-col">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                  {TEACHER_PROFILE.shortName}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  Mathematics
                </span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {TEACHER_PROFILE.name}
                </span>
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400 truncate">
                  {TEACHER_PROFILE.email}
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate("profile")}>
              <UserCircle className="h-4 w-4 text-slate-500" />
              <span>Teacher Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={toggleDarkMode}>
              {isDarkMode ? (
                <Sun className="h-4 w-4 text-slate-500" />
              ) : (
                <Moon className="h-4 w-4 text-slate-500" />
              )}
              <span>{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={onRequestLogout}
              className="text-red-600 focus:bg-red-50 focus:text-red-700 dark:text-red-400 dark:focus:bg-red-950/50"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
