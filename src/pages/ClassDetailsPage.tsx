import React, { useState } from "react";
import {
  ArrowLeft,
  Users,
  CalendarCheck,
  TrendingUp,
  User,
  FileBarChart2,
  Printer,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import { usePortal } from "@/src/context/PortalContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Input } from "@/src/components/ui/form-controls";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";

export function ClassDetailsPage() {
  const { classes, learners, assessments, marks, selectedClassId, navigate } = usePortal();
  const [searchTerm, setSearchTerm] = useState("");

  const currentClass =
    classes.find((c) => c.id === selectedClassId) ?? classes[0];

  const classLearners = learners.filter((l) => l.classId === currentClass.id);
  const filteredLearners = classLearners.filter(
    (l) =>
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.parentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const classAssessments = assessments.filter((a) => a.classId === currentClass.id);

  return (
    <div className="space-y-6">
      {/* Back navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate("classes")}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Classes
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("attendance", { classId: currentClass.id })}
          >
            Take Attendance
          </Button>
          <Button
            size="sm"
            onClick={() => navigate("marks", { classId: currentClass.id })}
          >
            Enter Marks
          </Button>
        </div>
      </div>

      {/* Class Summary Header Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {currentClass.subject} · {currentClass.room}
              </div>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {currentClass.name}
              </h1>
              <p className="mt-1 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <User className="h-4 w-4 text-slate-400" />
                <span>Teacher: {currentClass.teacherName}</span>
                <span aria-hidden="true">·</span>
                <span>{currentClass.schedule}</span>
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 border-t pt-4 lg:border-t-0 lg:pt-0 border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Learner Count
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                  <Users className="h-4 w-4 text-[#2563EB]" />
                  {currentClass.learnerCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Attendance Rate
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xl font-bold tabular-nums text-[#10B981]">
                  <CalendarCheck className="h-4 w-4" />
                  {currentClass.attendanceRate}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Class Average
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                  <TrendingUp className="h-4 w-4 text-[#2563EB]" />
                  {currentClass.classAverage}%
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs: Learners, Attendance, Marks, Reports */}
      <Tabs defaultValue="learners">
        <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
          <TabsTrigger value="learners">Learners</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="marks">Marks</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Learners Tab */}
        <TabsContent value="learners">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>{currentClass.name} Learner Roster</CardTitle>
                <CardDescription>
                  Showing {filteredLearners.length} active profiles in register sample
                </CardDescription>
              </div>
              <div className="w-full sm:w-64">
                <Input
                  placeholder="Filter by learner or parent..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-3 pr-4 font-medium">Name</th>
                      <th className="px-4 py-3 font-medium">Gender</th>
                      <th className="px-4 py-3 font-medium">Parent</th>
                      <th className="px-4 py-3 font-medium">Phone</th>
                      <th className="px-4 py-3 font-medium text-right">Attendance %</th>
                      <th className="px-4 py-3 font-medium text-right">Current Average</th>
                      <th className="py-3 pl-4 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {filteredLearners.map((learner) => (
                      <tr
                        key={learner.id}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                      >
                        <td className="py-3.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                          {learner.name}
                        </td>
                        <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                          {learner.gender}
                        </td>
                        <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                          {learner.parentName}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {learner.parentPhone}
                        </td>
                        <td className="px-4 py-3.5 text-right tabular-nums text-slate-700 dark:text-slate-300">
                          {learner.attendanceRate}%
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          {learner.currentAverage < 50 ? (
                            <Badge variant="destructive" className="tabular-nums">
                              {learner.currentAverage}% · At-Risk
                            </Badge>
                          ) : (
                            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                              {learner.currentAverage}%
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-4 text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              navigate("learner-profile", {
                                learnerId: learner.id,
                                classId: currentClass.id,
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
        </TabsContent>

        {/* Attendance Tab */}
        <TabsContent value="attendance">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>{currentClass.name} Attendance Summary</CardTitle>
                <CardDescription>
                  Term 3 attendance breakdown by learner
                </CardDescription>
              </div>
              <Button
                size="sm"
                onClick={() =>
                  navigate("attendance", { classId: currentClass.id })
                }
              >
                Open Daily Register
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-3 pr-4 font-medium">Learner</th>
                      <th className="px-4 py-3 font-medium text-right">Present</th>
                      <th className="px-4 py-3 font-medium text-right">Absent</th>
                      <th className="px-4 py-3 font-medium text-right">Late</th>
                      <th className="py-3 pl-4 text-right font-medium">Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {classLearners.map((learner) => (
                      <tr key={learner.id}>
                        <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">
                          {learner.name}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-emerald-600 dark:text-emerald-400">
                          {learner.presentDays} days
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-red-600 dark:text-red-400">
                          {learner.absentDays} days
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-amber-600 dark:text-amber-400">
                          {learner.lateDays} days
                        </td>
                        <td className="py-3 pl-4 text-right font-semibold tabular-nums">
                          {learner.attendanceRate}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Marks Tab */}
        <TabsContent value="marks">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>{currentClass.name} Assessments & Marks</CardTitle>
                <CardDescription>
                  Click an assessment to enter or update learner marks
                </CardDescription>
              </div>
              <Button
                size="sm"
                onClick={() =>
                  navigate("assessments", { classId: currentClass.id })
                }
              >
                New Assessment
              </Button>
            </CardHeader>
            <CardContent>
              {classAssessments.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No assessments recorded for {currentClass.name} yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {classAssessments.map((asm) => {
                    const recordedCount = marks.filter(
                      (m) => m.assessmentId === asm.id && m.mark !== null
                    ).length;

                    return (
                      <div
                        key={asm.id}
                        className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="font-medium text-slate-900 dark:text-slate-100">
                            {asm.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {asm.term} · {asm.date} · Total: {asm.totalMarks} marks ·{" "}
                            {recordedCount} entries recorded
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant={
                              asm.status === "Graded" ? "success" : "warning"
                            }
                          >
                            {asm.status}
                          </Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              navigate("marks", {
                                classId: currentClass.id,
                                assessmentId: asm.id,
                              })
                            }
                          >
                            Open Marksheet
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>{currentClass.name} Term Report</CardTitle>
              <CardDescription>
                Generate, download, or print consolidated class performance statements
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-5 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-950/50">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Class Aggregate
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                    {currentClass.classAverage}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pass Rate (≥ 50%)
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[#10B981]">
                    {Math.round(
                      (classLearners.filter((l) => l.currentAverage >= 50)
                        .length /
                        Math.max(1, classLearners.length)) *
                        100
                    )}
                    %
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Attendance Rate
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[#2563EB] dark:text-blue-400">
                    {currentClass.attendanceRate}%
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  onClick={() => navigate("reports", { classId: currentClass.id })}
                >
                  <FileBarChart2 className="h-4 w-4" />
                  Open Full Report Builder
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    toast.success(`${currentClass.name} Class Report PDF prepared`)
                  }
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </Button>
                <Button variant="outline" onClick={() => window.print()}>
                  <Printer className="h-4 w-4" />
                  Print Summary
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
