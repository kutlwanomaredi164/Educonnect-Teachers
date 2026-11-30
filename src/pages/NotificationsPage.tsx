import React, { useState } from "react";
import {
  Bell,
  CalendarCheck,
  GraduationCap,
  MessageSquare,
  Megaphone,
  CheckCheck,
} from "lucide-react";
import { usePortal } from "@/src/context/PortalContext";
import { NotificationCategory } from "@/src/types/educonnect";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { cn } from "@/src/lib/utils";

const CATEGORIES: ("All" | NotificationCategory)[] = [
  "All",
  "Attendance Alerts",
  "Uploaded Marks",
  "Parent Replies",
  "School Announcements",
];

export function NotificationsPage() {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    navigate,
  } = usePortal();

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | NotificationCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? notifications
      : notifications.filter((n) => n.category === selectedCategory);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getCategoryIcon = (category: NotificationCategory) => {
    switch (category) {
      case "Attendance Alerts":
        return CalendarCheck;
      case "Uploaded Marks":
        return GraduationCap;
      case "Parent Replies":
        return MessageSquare;
      case "School Announcements":
        return Megaphone;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Attendance alerts, uploaded marks confirmations, parent replies, and school announcements
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          disabled={unreadCount === 0}
          onClick={markAllNotificationsRead}
        >
          <CheckCheck className="h-4 w-4" />
          Mark all as read
        </Button>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
              selectedCategory === category
                ? "bg-[#2563EB] text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-4.5 w-4.5 text-[#2563EB]" />
            Activity Feed
          </CardTitle>
          <CardDescription>
            {filtered.length} notification(s) · {unreadCount} unread
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-slate-100 dark:divide-slate-800">
          {filtered.map((item) => {
            const Icon = getCategoryIcon(item.category);
            return (
              <div
                key={item.id}
                onClick={() => markNotificationRead(item.id)}
                className={cn(
                  "flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between rounded-lg transition-colors",
                  !item.read && "bg-blue-50/40 px-3 -mx-3 dark:bg-blue-950/20"
                )}
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </span>
                      {!item.read && <Badge variant="default">Unread</Badge>}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                    <p className="text-xs text-slate-400">
                      {item.category} · {item.timestamp}
                    </p>
                  </div>
                </div>

                {item.actionLabel && item.targetPage && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      markNotificationRead(item.id);
                      navigate(item.targetPage!, {
                        learnerId: item.learnerId,
                      });
                    }}
                    className="shrink-0"
                  >
                    {item.actionLabel}
                  </Button>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
