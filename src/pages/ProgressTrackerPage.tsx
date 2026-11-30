import React, { useState } from "react";
import {
  TrendingUp,
  Award,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { usePortal } from "@/src/context/PortalContext";
import {
  ASSESSMENT_AVERAGE_CHART,
  TERM_PERFORMANCE_TRENDS,
} from "@/src/data/mockData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Select } from "@/src/components/ui/form-controls";

export function ProgressTrackerPage() {
  const { classes, learners, navigate, isDarkMode } = usePortal();
  const [classFilter, setClassFilter] = useState<string>("all");

  const scopedLearners =
    classFilter === "all"
      ? learners
      : learners.filter((l) => l.classId === classFilter);

  const topLearners = [...scopedLearners]
    .sort((a, b) => b.currentAverage - a.currentAverage)
    .slice(0, 5);

  const atRiskLearners = scopedLearners
    .filter((l) => l.currentAverage < 50)
    .sort((a, b) => a.currentAverage - b.currentAverage);

  const avgScore = Math.round(
    scopedLearners.reduce((acc, l) => acc + l.currentAverage, 0) /
      Math.max(1, scopedLearners.length)
  );

  const passRate = Math.round(
    (scopedLearners.filter((l) => l.currentAverage >= 50).length /
      Math.max(1, scopedLearners.length)) *
      100
  );

  const distinctionCount = scopedLearners.filter(
    (l) => l.currentAverage >= 80
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Progress Tracker
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitor term-over-term growth, assessment averages, top achievers, and learners needing support
          </p>
        </div>

        <div className="w-full sm:w-56">
          <Select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            aria-label="Filter progress by class"
          >
            <option value="all">All Classes (185 Learners)</option>
            {classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name} ({cls.learnerCount} Learners)
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Performance Trends Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Aggregate Average
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
                {avgScore}%
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981]">
                <ArrowUpRight className="h-3.5 w-3.5" />
                +3.2% vs Term 2
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Pass Rate (≥ 50%)
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-3xl font-bold tabular-nums text-[#10B981]">
                {passRate}%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Target: 85%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Distinction Achievers (≥ 80%)
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-3xl font-bold tabular-nums text-[#2563EB] dark:text-blue-400">
                {distinctionCount}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Merit certificate eligible
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Class Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-4.5 w-4.5 text-[#2563EB]" />
              Class Performance Trends
            </CardTitle>
            <CardDescription>
              Term 1 to Term 3 progression across core grades
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={TERM_PERFORMANCE_TRENDS}
                  margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={isDarkMode ? "#1e293b" : "#e2e8f0"}
                  />
                  <XAxis
                    dataKey="term"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDarkMode ? "#94a3b8" : "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    domain={[55, 90]}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: isDarkMode ? "#94a3b8" : "#64748b", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDarkMode ? "#0f172a" : "#ffffff",
                      borderColor: isDarkMode ? "#1e293b" : "#e2e8f0",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Line
                    type="monotone"
                    dataKey="grade8a"
                    name="Grade 8A"
                    stroke="#2563EB"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="grade9b"
                    name="Grade 9B"
                    stroke="#F59E0B"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="grade10a"
                    name="Grade 10A"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Average Marks by Assessment */}
        <Card>
          <CardHeader>
            <CardTitle>Average Marks by Assessment</CardTitle>
            <CardDescription>
              Mean percentage and pass rate across recent Term 3 assessments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ASSESSMENT_AVERAGE_CHART}
                  margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={isDarkMode ? "#1e293b" : "#e2e8f0"}
                  />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDarkMode ? "#94a3b8" : "#64748b", fontSize: 12 }}
                  />
                  <YAxis
                    domain={[50, 100]}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: isDarkMode ? "#94a3b8" : "#64748b", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDarkMode ? "#0f172a" : "#ffffff",
                      borderColor: isDarkMode ? "#1e293b" : "#e2e8f0",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar
                    dataKey="average"
                    name="Average %"
                    fill="#2563EB"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={32}
                  />
                  <Bar
                    dataKey="passRate"
                    name="Pass Rate %"
                    fill="#10B981"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Learners & At-Risk Learners */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-4.5 w-4.5 text-[#10B981]" />
              Top Performing Learners
            </CardTitle>
            <CardDescription>
              Highest academic averages in selected scope
            </CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 dark:divide-slate-800">
            {topLearners.map((learner, index) => (
              <div
                key={learner.id}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {index + 1}
                  </span>
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate("learner-profile", {
                          learnerId: learner.id,
                          classId: learner.classId,
                        })
                      }
                      className="text-sm font-medium text-slate-900 hover:text-[#2563EB] dark:text-slate-100 dark:hover:text-blue-400 cursor-pointer"
                    >
                      {learner.name}
                    </button>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {learner.className} · {learner.attendanceRate}% attendance
                    </p>
                  </div>
                </div>
                <Badge variant="success" className="tabular-nums">
                  {learner.currentAverage}%
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-4.5 w-4.5 text-red-600 dark:text-red-400" />
              At-Risk Learners
            </CardTitle>
            <CardDescription>
              Learners below 50% requiring immediate intervention
            </CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 dark:divide-slate-800">
            {atRiskLearners.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">
                No learners below 50% in this class.
              </p>
            ) : (
              atRiskLearners.map((learner) => (
                <div
                  key={learner.id}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate("learner-profile", {
                          learnerId: learner.id,
                          classId: learner.classId,
                        })
                      }
                      className="text-sm font-medium text-slate-900 hover:text-[#2563EB] dark:text-slate-100 dark:hover:text-blue-400 cursor-pointer"
                    >
                      {learner.name}
                    </button>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {learner.className} · Parent: {learner.parentName}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="destructive" className="tabular-nums">
                      {learner.currentAverage}%
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate("communication")}
                    >
                      Notify
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
