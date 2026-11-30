import React, { useState } from "react";
import {
  FileBarChart2,
  Download,
  Mail,
  Printer,
  User,
  Users,
  ClipboardList,
  CalendarCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { usePortal } from "@/src/context/PortalContext";
import { TEACHER_PROFILE } from "@/src/data/mockData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Label, Select } from "@/src/components/ui/form-controls";
import { cn } from "@/src/lib/utils";

type ReportType =
  | "individual"
  | "class"
  | "assessment"
  | "attendance";

export function ReportsPage() {
  const {
    classes,
    learners,
    assessments,
    selectedClassId,
    addCommunication,
  } = usePortal();

  const [reportType, setReportType] = useState<ReportType>("individual");
  const [chosenClassId, setChosenClassId] = useState(selectedClassId);
  const [chosenLearnerId, setChosenLearnerId] = useState(
    learners[0]?.id || "lrn-101"
  );
  const [chosenAssessmentId, setChosenAssessmentId] = useState(
    assessments[0]?.id || "asm-1"
  );
  const [generatedAt, setGeneratedAt] = useState("30 Nov 2026 · 08:45");

  const activeClass =
    classes.find((c) => c.id === chosenClassId) ?? classes[0];
  const activeLearner =
    learners.find((l) => l.id === chosenLearnerId) ?? learners[0];
  const activeAssessment =
    assessments.find((a) => a.id === chosenAssessmentId) ?? assessments[0];

  const reportCards: {
    id: ReportType;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: "individual",
      title: "Individual Learner Report",
      description: "Comprehensive academic & attendance statement for a single learner",
      icon: User,
    },
    {
      id: "class",
      title: "Class Report",
      description: "Class-wide grade distribution, averages, and pass rate analysis",
      icon: Users,
    },
    {
      id: "assessment",
      title: "Assessment Report",
      description: "Itemized assessment results, highest/lowest scores, and median",
      icon: ClipboardList,
    },
    {
      id: "attendance",
      title: "Attendance Report",
      description: "Term attendance summary including absent and late patterns",
      icon: CalendarCheck,
    },
  ];

  const handleGenerate = () => {
    const now = new Date();
    setGeneratedAt(
      `30 Nov 2026 · ${now.getHours().toString().padStart(2, "0")}:${now
        .getMinutes()
        .toString()
        .padStart(2, "0")}`
    );
    toast.success("Report Generated", {
      description: `Updated preview for ${
        reportCards.find((r) => r.id === reportType)?.title
      }.`,
    });
  };

  const handleDownloadPdf = () => {
    toast.success("PDF Export Ready", {
      description: "Academic report PDF prepared for download.",
    });
  };

  const handleEmailParent = () => {
    if (reportType === "individual" && activeLearner) {
      addCommunication({
        recipientName: activeLearner.parentName,
        learnerName: activeLearner.name,
        className: activeLearner.className,
        channel: "Email",
        subject: `Term 3 Academic Progress Report — ${activeLearner.name}`,
        message: `Dear ${activeLearner.parentName}, please find attached ${activeLearner.name}'s Term 3 Academic & Attendance Report (${activeLearner.currentAverage}% average, ${activeLearner.attendanceRate}% attendance).`,
      });
      toast.success(`Report emailed to ${activeLearner.parentName}`);
    } else {
      toast.success(`Class summary emailed to ${activeClass.name} parent mailing list`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="no-print">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Reports Center
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Generate, download, email, or print official school progress and attendance reports
        </p>
      </div>

      {/* 4 Report Type Cards */}
      <div className="no-print grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reportCards.map((item) => {
          const Icon = item.icon;
          const active = reportType === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setReportType(item.id)}
              className={cn(
                "flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer",
                active
                  ? "border-[#2563EB] bg-blue-50/60 shadow-xs dark:border-blue-500 dark:bg-blue-950/40"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              )}
            >
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg",
                  active
                    ? "bg-[#2563EB] text-white"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {item.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Configuration & Action Bar */}
      <Card className="no-print">
        <CardContent className="flex flex-col gap-4 p-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            {reportType === "individual" && (
              <div className="space-y-2">
                <Label htmlFor="rep-learner">Select Learner</Label>
                <Select
                  id="rep-learner"
                  value={chosenLearnerId}
                  onChange={(e) => setChosenLearnerId(e.target.value)}
                >
                  {learners.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} ({l.className})
                    </option>
                  ))}
                </Select>
              </div>
            )}

            {(reportType === "class" || reportType === "attendance") && (
              <div className="space-y-2">
                <Label htmlFor="rep-class">Select Class</Label>
                <Select
                  id="rep-class"
                  value={chosenClassId}
                  onChange={(e) => setChosenClassId(e.target.value)}
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} — {c.subject}
                    </option>
                  ))}
                </Select>
              </div>
            )}

            {reportType === "assessment" && (
              <div className="space-y-2">
                <Label htmlFor="rep-asm">Select Assessment</Label>
                <Select
                  id="rep-asm"
                  value={chosenAssessmentId}
                  onChange={(e) => setChosenAssessmentId(e.target.value)}
                >
                  {assessments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title} ({a.className})
                    </option>
                  ))}
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="rep-term">Academic Term</Label>
              <Select id="rep-term" defaultValue="Term 3">
                <option value="Term 1">Term 1 (2026)</option>
                <option value="Term 2">Term 2 (2026)</option>
                <option value="Term 3">Term 3 (2026)</option>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button onClick={handleGenerate}>
              <Sparkles className="h-4 w-4" />
              Generate
            </Button>
            <Button variant="outline" onClick={handleDownloadPdf}>
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="outline" onClick={handleEmailParent}>
              <Mail className="h-4 w-4" />
              Email Parent
            </Button>
            <Button variant="outline" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              Print Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Printable Report Preview */}
      <Card>
        <CardHeader className="border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                {TEACHER_PROFILE.school} · Official Statement
              </p>
              <CardTitle className="mt-1 text-xl">
                {reportCards.find((r) => r.id === reportType)?.title}
              </CardTitle>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-500 dark:text-slate-400">
              <p>Prepared by {TEACHER_PROFILE.name}</p>
              <p className="font-mono">Generated: {generatedAt}</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {reportType === "individual" && activeLearner && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-950/50">
                <div>
                  <p className="text-xs text-slate-500">Learner Name</p>
                  <p className="mt-0.5 font-semibold text-slate-900 dark:text-white">
                    {activeLearner.name}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Class & ID</p>
                  <p className="mt-0.5 font-medium tabular-nums text-slate-800 dark:text-slate-200">
                    {activeLearner.className} · {activeLearner.studentNumber}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Overall Average</p>
                  <p className="mt-0.5 font-bold tabular-nums text-slate-900 dark:text-white">
                    {activeLearner.currentAverage}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Attendance</p>
                  <p className="mt-0.5 font-bold tabular-nums text-[#10B981]">
                    {activeLearner.attendanceRate}%
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800">
                      <th className="py-2.5 pr-4 font-medium">Subject</th>
                      <th className="px-4 py-2.5 font-medium text-right">Term Average</th>
                      <th className="py-2.5 pl-4 text-right font-medium">Standing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeLearner.subjectAverages.map((subj) => (
                      <tr key={subj.subject}>
                        <td className="py-3 pr-4 font-medium">{subj.subject}</td>
                        <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums">
                          {subj.average}%
                        </td>
                        <td className="py-3 pl-4 text-right">
                          {subj.average < 50 ? (
                            <Badge variant="destructive">Needs Support</Badge>
                          ) : subj.average >= 80 ? (
                            <Badge variant="success">Distinction</Badge>
                          ) : (
                            <Badge variant="default">Competent</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {reportType === "class" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                <div>
                  <p className="text-sm font-semibold">{activeClass.name} — {activeClass.subject}</p>
                  <p className="text-xs text-slate-500">{activeClass.learnerCount} Learners · Attendance {activeClass.attendanceRate}%</p>
                </div>
                <p className="text-xl font-bold tabular-nums text-[#2563EB] dark:text-blue-400">
                  Class Avg: {activeClass.classAverage}%
                </p>
              </div>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800">
                    <th className="py-2.5 pr-4 font-medium">Learner</th>
                    <th className="px-4 py-2.5 font-medium text-right">Attendance</th>
                    <th className="py-2.5 pl-4 text-right font-medium">Average</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {learners
                    .filter((l) => l.classId === activeClass.id)
                    .map((l) => (
                      <tr key={l.id}>
                        <td className="py-2.5 pr-4 font-medium">{l.name}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums">{l.attendanceRate}%</td>
                        <td className="py-2.5 pl-4 text-right font-semibold tabular-nums">
                          {l.currentAverage}%
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {reportType === "assessment" && activeAssessment && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                <p className="text-base font-semibold">{activeAssessment.title}</p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  {activeAssessment.className} · {activeAssessment.subject} · {activeAssessment.term} · Total Marks: {activeAssessment.totalMarks} · Date: {activeAssessment.date}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-xs text-slate-500">Mean Percentage</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">{activeAssessment.averageScore ?? 75}%</p>
                </div>
                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-xs text-slate-500">Highest Score</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[#10B981]">94%</p>
                </div>
                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-xs text-slate-500">Moderation Status</p>
                  <p className="mt-1 text-lg font-semibold">{activeAssessment.status}</p>
                </div>
              </div>
            </div>
          )}

          {reportType === "attendance" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                <p className="text-base font-semibold">{activeClass.name} — Term 3 Attendance Register Summary</p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  Class Attendance Rate: {activeClass.attendanceRate}% · 50 School Days Recorded
                </p>
              </div>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800">
                    <th className="py-2.5 pr-4 font-medium">Learner</th>
                    <th className="px-4 py-2.5 font-medium text-right">Present</th>
                    <th className="px-4 py-2.5 font-medium text-right">Absent</th>
                    <th className="px-4 py-2.5 font-medium text-right">Late</th>
                    <th className="py-2.5 pl-4 text-right font-medium">Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {learners
                    .filter((l) => l.classId === activeClass.id)
                    .map((l) => (
                      <tr key={l.id}>
                        <td className="py-2.5 pr-4 font-medium">{l.name}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums">{l.presentDays}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums text-red-600 dark:text-red-400">{l.absentDays}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums text-amber-600 dark:text-amber-400">{l.lateDays}</td>
                        <td className="py-2.5 pl-4 text-right font-semibold tabular-nums">{l.attendanceRate}%</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
