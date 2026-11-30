import React from "react";
import {
  Users,
  CalendarCheck,
  ClipboardList,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { usePortal } from "@/src/context/PortalContext";
import { WEEKLY_ATTENDANCE_DATA } from "@/src/data/mockData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

export function DashboardPage() {
  const { learners, tasks, toggleTask, assessments, navigate, isDarkMode } = usePortal();

  const pendingAssessmentsCount = assessments.filter(
    (a) => a.status === "Pending Grading"
  ).length;

  const atRiskLearners = learners
    .filter((l) => l.currentAverage < 50)
    .sort((a, b) => a.currentAverage - b.currentAverage);

  const completedTasksCount = tasks.filter((t) => t.completed).length;

  const stats = [
    {
      label: "My Learners",
      value: "185",
      trend: "+4 this term",
      trendTone: "text-[#10B981]",
      subtext: "Across 5 classes",
      icon: Users,
      iconBg: "bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400",
      onClick: () => navigate("classes"),
    },
    {
      label: "Today's Attendance",
      value: "94%",
      trend: "+1.8% vs last week",
      trendTone: "text-[#10B981]",
      subtext: "174 of 185 present",
      icon: CalendarCheck,
      iconBg: "bg-emerald-50 text-[#10B981] dark:bg-emerald-950/60 dark:text-emerald-400",
      onClick: () => navigate("attendance"),
    },
    {
      label: "Assessments Pending",
      value: String(pendingAssessmentsCount),
      trend: "Due this week",
      trendTone: "text-amber-600 dark:text-amber-400",
      subtext: "Ready for mark entry",
      icon: ClipboardList,
      iconBg: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
      onClick: () => navigate("assessments"),
    },
    {
      label: "Class Average",
      value: "76%",
      trend: "+2.4% vs Term 2",
      trendTone: "text-[#10B981]",
      subtext: "Mathematics aggregate",
      icon: TrendingUp,
      iconBg: "bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400",
      onClick: () => navigate("progress"),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px] dark:text-white text-balance">
            Good Morning, Mr Mokoena
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Here's what's happening in your classes today.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("attendance")}
          >
            Take Attendance
          </Button>
          <Button size="sm" onClick={() => navigate("marks")}>
            Upload Marks
          </Button>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card
              key={stat.label}
              onClick={stat.onClick}
              className="group cursor-pointer transition-all duration-150 hover:border-slate-300 hover:shadow-sm dark:hover:border-slate-700"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold tracking-tight tabular-nums text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                      stat.iconBg
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800/80">
                  <span className={cn("inline-flex items-center gap-1 font-medium", stat.trendTone)}>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {stat.trend}
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 truncate">
                    {stat.subtext}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid: Attendance Chart + Today's Tasks */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Attendance Overview Chart */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <div>
              <CardTitle>Attendance Overview</CardTitle>
              <CardDescription>
                Daily attendance rate across all assigned classes this week
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("attendance")}
              className="text-xs text-[#2563EB] dark:text-blue-400"
            >
              Open Register
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={WEEKLY_ATTENDANCE_DATA}
                  margin={{ top: 12, right: 12, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={isDarkMode ? "#1e293b" : "#e2e8f0"}
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: isDarkMode ? "#94a3b8" : "#64748b",
                      fontSize: 12,
                    }}
                    dy={8}
                  />
                  <YAxis
                    domain={[75, 100]}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(val) => `${val}%`}
                    tick={{
                      fill: isDarkMode ? "#94a3b8" : "#64748b",
                      fontSize: 12,
                    }}
                  />
                  <Tooltip
                    cursor={{
                      fill: isDarkMode
                        ? "rgba(51, 65, 85, 0.35)"
                        : "rgba(241, 245, 249, 0.8)",
                    }}
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-md dark:border-slate-800 dark:bg-slate-900">
                          <p className="font-semibold text-slate-900 dark:text-white">
                            {label}
                          </p>
                          <p className="mt-1 text-slate-600 dark:text-slate-300 tabular-nums">
                            Attendance: <span className="font-semibold text-[#2563EB] dark:text-blue-400">{data.rate}%</span>
                          </p>
                          <p className="text-slate-500 dark:text-slate-400 tabular-nums">
                            {data.present} present · {data.absent} absent
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="rate" radius={[6, 6, 0, 0]} maxBarSize={46}>
                    {WEEKLY_ATTENDANCE_DATA.map((entry) => (
                      <Cell
                        key={entry.day}
                        fill={
                          entry.rate >= 95
                            ? "#10B981"
                            : entry.rate < 90
                            ? "#F59E0B"
                            : "#2563EB"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>Weekly Avg: <strong className="text-slate-900 dark:text-slate-100 tabular-nums">92.6%</strong></span>
              <span aria-hidden="true">·</span>
              <span>Highest: <strong className="text-[#10B981] tabular-nums">Friday (96%)</strong></span>
              <span aria-hidden="true">·</span>
              <span>Lowest: <strong className="text-amber-600 dark:text-amber-400 tabular-nums">Thursday (89%)</strong></span>
            </div>
          </CardContent>
        </Card>

        {/* Today's Tasks Section */}
        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
            <div>
              <CardTitle>Today's Tasks</CardTitle>
              <CardDescription>
                {completedTasksCount} of {tasks.length} items completed
              </CardDescription>
            </div>
            <span className="font-mono text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
              {Math.round((completedTasksCount / tasks.length) * 100)}%
            </span>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-3.5 transition-colors",
                  task.completed
                    ? "border-slate-200/70 bg-slate-50/70 dark:border-slate-800/70 dark:bg-slate-950/40"
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="mt-0.5 shrink-0 text-slate-400 hover:text-[#10B981] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-full"
                  aria-label={
                    task.completed
                      ? `Mark "${task.title}" incomplete`
                      : `Mark "${task.title}" complete`
                  }
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-[#10B981]" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={cn(
                        "text-left text-sm font-medium cursor-pointer",
                        task.completed
                          ? "line-through text-slate-400 dark:text-slate-500"
                          : "text-slate-900 dark:text-slate-100"
                      )}
                    >
                      {task.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(task.targetPage)}
                      className="shrink-0 text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400 cursor-pointer"
                    >
                      Open
                    </button>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {task.description}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* At-Risk Learners Card */}
      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-4.5 w-4.5 text-red-600 dark:text-red-400" />
              At-Risk Learners
            </CardTitle>
            <CardDescription>
              Learners averaging below 50% who require academic intervention or parent outreach
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("progress")}
          >
            View Progress Tracker
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-3 pr-4 font-medium">Learner</th>
                  <th className="px-4 py-3 font-medium">Grade</th>
                  <th className="px-4 py-3 font-medium">Parent Contact</th>
                  <th className="px-4 py-3 font-medium text-right">Attendance</th>
                  <th className="px-4 py-3 font-medium text-right">Average</th>
                  <th className="py-3 pl-4 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {atRiskLearners.map((learner) => (
                  <tr
                    key={learner.id}
                    className="group transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="py-3.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                      <button
                        type="button"
                        onClick={() =>
                          navigate("learner-profile", {
                            learnerId: learner.id,
                            classId: learner.classId,
                          })
                        }
                        className="hover:text-[#2563EB] dark:hover:text-blue-400 cursor-pointer text-left"
                      >
                        {learner.name}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                      {learner.className}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400">
                      {learner.parentName} ·{" "}
                      <span className="font-mono text-xs">{learner.parentPhone}</span>
                    </td>
                    <td className="px-4 py-3.5 text-right tabular-nums text-slate-600 dark:text-slate-300">
                      {learner.attendanceRate}%
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Badge variant="destructive" className="tabular-nums">
                        {learner.currentAverage}% · Below 50%
                      </Badge>
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          navigate("learner-profile", {
                            learnerId: learner.id,
                            classId: learner.classId,
                          })
                        }
                      >
                        View Profile
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
