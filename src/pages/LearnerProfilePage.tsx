import React from "react";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  CalendarCheck,
  Bell,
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

export function LearnerProfilePage() {
  const { learners, selectedLearnerId, navigate, isDarkMode } = usePortal();

  const learner =
    learners.find((l) => l.id === selectedLearnerId) ?? learners[0];

  const isAtRisk = learner.currentAverage < 50;
  const isMonitor = learner.currentAverage >= 50 && learner.currentAverage < 65;

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            navigate("class-details", { classId: learner.classId })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {learner.className}
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("reports")}
          >
            Generate Learner Report
          </Button>
          <Button size="sm" onClick={() => navigate("communication")}>
            <MessageSquare className="h-4 w-4" />
            Message Parent
          </Button>
        </div>
      </div>

      {/* Profile Header & Risk Indicator */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400">
                {learner.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {learner.name}
                  </h1>
                  {isAtRisk ? (
                    <Badge variant="destructive">
                      <AlertTriangle className="h-3 w-3" />
                      At-Risk (&lt; 50%)
                    </Badge>
                  ) : isMonitor ? (
                    <Badge variant="warning">Monitor Progress</Badge>
                  ) : (
                    <Badge variant="success">
                      <CheckCircle2 className="h-3 w-3" />
                      On Track
                    </Badge>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {learner.className} ·{" "}
                  <span className="font-mono">{learner.studentNumber}</span> ·{" "}
                  {learner.gender} · DOB: {learner.dateOfBirth}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t pt-4 lg:border-t-0 lg:pt-0 border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Current Average
                </p>
                <p
                  className={`mt-1 text-2xl font-bold tabular-nums ${
                    isAtRisk
                      ? "text-red-600 dark:text-red-400"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {learner.currentAverage}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Attendance %
                </p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-[#10B981]">
                  {learner.attendanceRate}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Risk Indicator
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {isAtRisk ? "High Priority" : isMonitor ? "Moderate" : "Low Risk"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Grid: Subject Averages + Parent Contact & Attendance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Subject Averages */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Subject Averages</CardTitle>
            <CardDescription>
              Term 3 cumulative performance across enrolled subjects
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={learner.subjectAverages}
                  margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={isDarkMode ? "#1e293b" : "#e2e8f0"}
                  />
                  <XAxis
                    dataKey="subject"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDarkMode ? "#94a3b8" : "#64748b", fontSize: 11 }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: isDarkMode ? "#94a3b8" : "#64748b", fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDarkMode ? "#0f172a" : "#ffffff",
                      borderColor: isDarkMode ? "#1e293b" : "#e2e8f0",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="average" name="Average %" radius={[5, 5, 0, 0]} maxBarSize={40}>
                    {learner.subjectAverages.map((entry) => (
                      <Cell
                        key={entry.subject}
                        fill={
                          entry.average < 50
                            ? "#DC2626"
                            : entry.average >= 80
                            ? "#10B981"
                            : "#2563EB"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Parent Contact Information + Attendance Breakdown */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-4.5 w-4.5 text-[#2563EB]" />
                Parent Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">Primary Contact</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {learner.parentName} ({learner.parentRelation})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" />
                  Phone
                </span>
                <span className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
                  {learner.parentPhone}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </span>
                <span className="text-xs font-medium text-[#2563EB] dark:text-blue-400">
                  {learner.parentEmail}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <CalendarCheck className="h-4.5 w-4.5 text-[#10B981]" />
                Attendance Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="text-xs text-slate-500">Present</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-[#10B981]">
                  {learner.presentDays}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="text-xs text-slate-500">Absent</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-red-600 dark:text-red-400">
                  {learner.absentDays}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="text-xs text-slate-500">Late</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  {learner.lateDays}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Assessment History & Recent Notifications */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Assessment History</CardTitle>
            <CardDescription>
              Recorded test, quiz, and examination marks
            </CardDescription>
          </CardHeader>
          <CardContent>
            {learner.assessmentHistory.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">
                No individual assessment history logged yet for this term.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800">
                      <th className="py-2.5 pr-4 font-medium">Assessment</th>
                      <th className="px-4 py-2.5 font-medium">Date</th>
                      <th className="px-4 py-2.5 font-medium text-right">Score</th>
                      <th className="py-2.5 pl-4 text-right font-medium">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {learner.assessmentHistory.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3 pr-4">
                          <p className="font-medium text-slate-900 dark:text-slate-100">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {item.subject} · {item.term}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 tabular-nums">
                          {item.date}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-xs font-medium tabular-nums">
                          {item.score} / {item.totalMarks}
                        </td>
                        <td className="py-3 pl-4 text-right">
                          <Badge
                            variant={
                              item.percentage < 50
                                ? "destructive"
                                : item.percentage >= 80
                                ? "success"
                                : "default"
                            }
                            className="tabular-nums"
                          >
                            {item.percentage}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-4.5 w-4.5 text-[#2563EB]" />
              Recent Notifications
            </CardTitle>
            <CardDescription>
              Parent alerts and academic updates linked to {learner.name}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {learner.recentNotifications.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">
                No recent notifications sent for {learner.name}.
              </p>
            ) : (
              learner.recentNotifications.map((ntf) => (
                <div
                  key={ntf.id}
                  className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline">{ntf.channel}</Badge>
                    <span className="text-xs text-slate-400">{ntf.date}</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {ntf.title}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
