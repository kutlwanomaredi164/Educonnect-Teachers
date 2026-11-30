import React, { useState } from "react";
import {
  Check,
  X,
  Clock,
  CheckCircle2,
  Send,
  Users,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";
import { usePortal } from "@/src/context/PortalContext";
import { AttendanceStatus } from "@/src/types/educonnect";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Input, Label, Select } from "@/src/components/ui/form-controls";
import { cn } from "@/src/lib/utils";

export function AttendancePage() {
  const {
    classes,
    learners,
    selectedClassId,
    setSelectedClassId,
    attendanceRecords,
    setLearnerAttendance,
    markAllPresent,
    addCommunication,
    tasks,
    toggleTask,
    navigate,
  } = usePortal();

  const [selectedDate, setSelectedDate] = useState("2026-11-30");
  const [savedSummary, setSavedSummary] = useState<{
    className: string;
    date: string;
    absentLearners: { name: string; parentName: string; parentPhone: string }[];
    lateLearners: { name: string; parentName: string; parentPhone: string }[];
  } | null>(null);

  const activeClass =
    classes.find((c) => c.id === selectedClassId) ?? classes[0];
  const classLearners = learners.filter((l) => l.classId === activeClass.id);
  const recordKey = `${activeClass.id}_${selectedDate}`;
  const currentMap = attendanceRecords[recordKey] || {};

  const getStatus = (learnerId: string): AttendanceStatus =>
    currentMap[learnerId] || "present";

  const presentCount = classLearners.filter(
    (l) => getStatus(l.id) === "present"
  ).length;
  const absentCount = classLearners.filter(
    (l) => getStatus(l.id) === "absent"
  ).length;
  const lateCount = classLearners.filter(
    (l) => getStatus(l.id) === "late"
  ).length;

  const handleSaveAttendance = () => {
    const absentList = classLearners
      .filter((l) => getStatus(l.id) === "absent")
      .map((l) => ({
        name: l.name,
        parentName: l.parentName,
        parentPhone: l.parentPhone,
      }));
    const lateList = classLearners
      .filter((l) => getStatus(l.id) === "late")
      .map((l) => ({
        name: l.name,
        parentName: l.parentName,
        parentPhone: l.parentPhone,
      }));

    setSavedSummary({
      className: activeClass.name,
      date: selectedDate,
      absentLearners: absentList,
      lateLearners: lateList,
    });

    const attTask = tasks.find((t) => t.id === "task-1");
    if (attTask && !attTask.completed && activeClass.id === "cls-8a") {
      toggleTask("task-1");
    }

    toast.success("Attendance Submitted Successfully", {
      description: `${activeClass.name} (${selectedDate}) — ${presentCount} present, ${absentCount} absent, ${lateCount} late.`,
    });
  };

  const handleDispatchParentAlerts = () => {
    if (!savedSummary) return;
    [...savedSummary.absentLearners, ...savedSummary.lateLearners].forEach(
      (item) => {
        const isAbsent = savedSummary.absentLearners.some(
          (a) => a.name === item.name
        );
        addCommunication({
          recipientName: item.parentName,
          learnerName: item.name,
          className: savedSummary.className,
          channel: "SMS",
          message: isAbsent
            ? `Oakridge Secondary: ${item.name} was marked absent for ${savedSummary.className} on ${savedSummary.date}. Please confirm reason.`
            : `Oakridge Secondary: ${item.name} arrived late to ${savedSummary.className} on ${savedSummary.date}.`,
        });
      }
    );
    toast.success("Automatic parent notifications queued & sent via SMS");
    navigate("communication");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Daily Attendance
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Mark present, absent, or late learners and prepare automated parent alerts
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            markAllPresent(
              recordKey,
              classLearners.map((l) => l.id)
            )
          }
        >
          <Check className="h-4 w-4 text-[#10B981]" />
          Mark All Present
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="att-class">Select Class</Label>
            <Select
              id="att-class"
              value={activeClass.id}
              onChange={(e) => {
                setSelectedClassId(e.target.value);
                setSavedSummary(null);
              }}
            >
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} — {cls.subject} ({cls.learnerCount} Learners)
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="att-date">Select Date</Label>
            <div className="relative">
              <Input
                id="att-date"
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSavedSummary(null);
                }}
              />
            </div>
          </div>

          <div className="flex items-end">
            <div className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#2563EB]" />
                Register Sample
              </span>
              <span className="font-semibold tabular-nums">
                {classLearners.length} / {activeClass.learnerCount} learners
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Post-save Parent Notification Confirmation */}
      {savedSummary && (
        <Card className="border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Attendance Submitted Successfully
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  {savedSummary.absentLearners.length + savedSummary.lateLearners.length > 0
                    ? `Automatic parent notifications prepared for ${
                        savedSummary.absentLearners.length
                      } absent and ${savedSummary.lateLearners.length} late learner(s): ${[
                        ...savedSummary.absentLearners,
                        ...savedSummary.lateLearners,
                      ]
                        .map((i) => i.name)
                        .join(", ")}.`
                    : `All learners in ${savedSummary.className} marked present. No parent alerts required.`}
                </p>
              </div>
            </div>
            {savedSummary.absentLearners.length + savedSummary.lateLearners.length >
              0 && (
              <Button
                size="sm"
                variant="accent"
                onClick={handleDispatchParentAlerts}
              >
                <Send className="h-3.5 w-3.5" />
                Send Parent Alerts
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Attendance Register Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle>{activeClass.name} Attendance Register</CardTitle>
              <CardDescription className="flex items-center gap-1.5 mt-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>{selectedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeClass.subject}</span>
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {classLearners.map((learner) => {
              const status = getStatus(learner.id);
              return (
                <div
                  key={learner.id}
                  className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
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
                      className="text-sm font-medium text-slate-900 hover:text-[#2563EB] dark:text-slate-100 dark:hover:text-blue-400 cursor-pointer text-left"
                    >
                      {learner.name}
                    </button>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono">{learner.studentNumber}</span> · Parent:{" "}
                      {learner.parentName}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLearnerAttendance(recordKey, learner.id, "present")
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                        status === "present"
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                      Present
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setLearnerAttendance(recordKey, learner.id, "absent")
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                        status === "absent"
                          ? "border-red-600 bg-red-600 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                      )}
                    >
                      <X className="h-3.5 w-3.5" />
                      Absent
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setLearnerAttendance(recordKey, learner.id, "late")
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                        status === "late"
                          ? "border-amber-500 bg-amber-500 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                      )}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      Late
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Summary + Save Button */}
          <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div>
                <span className="text-slate-500 dark:text-slate-400">
                  Present Count:{" "}
                </span>
                <strong className="tabular-nums text-[#10B981]">
                  {presentCount}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">
                  Absent Count:{" "}
                </span>
                <strong className="tabular-nums text-red-600 dark:text-red-400">
                  {absentCount}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">
                  Late Count:{" "}
                </span>
                <strong className="tabular-nums text-amber-600 dark:text-amber-400">
                  {lateCount}
                </strong>
              </div>
            </div>

            <Button onClick={handleSaveAttendance}>Save Attendance</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
