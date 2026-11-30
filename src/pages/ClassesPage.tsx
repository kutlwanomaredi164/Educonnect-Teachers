import React from "react";
import { Users, CalendarCheck, TrendingUp, ArrowRight, BookOpen } from "lucide-react";
import { usePortal } from "@/src/context/PortalContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";

export function ClassesPage() {
  const { classes, learners, navigate } = usePortal();

  const totalLearners = classes.reduce((acc, c) => acc + c.learnerCount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            My Classes
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {classes.length} assigned classes ·{" "}
            <span className="tabular-nums font-medium text-slate-700 dark:text-slate-300">
              {totalLearners} Total Learners
            </span>
          </p>
        </div>
        <Button size="sm" onClick={() => navigate("attendance")}>
          Take Today's Attendance
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {classes.map((cls) => {
          const atRiskCount = learners.filter(
            (l) => l.classId === cls.id && l.currentAverage < 50
          ).length;

          return (
            <Card
              key={cls.id}
              onClick={() => navigate("class-details", { classId: cls.id })}
              className="group cursor-pointer transition-all duration-150 hover:border-[#2563EB]/50 hover:shadow-md dark:hover:border-blue-500/50"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="text-xl font-bold group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                      {cls.name}
                    </CardTitle>
                    <CardDescription className="mt-1 flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{cls.subject}</span>
                    </CardDescription>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400">
                    <Users className="h-5 w-5" />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {cls.room} · {cls.schedule}
                </div>

                <div className="grid grid-cols-3 gap-2 border-y border-slate-100 py-3 dark:border-slate-800">
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Learners
                    </p>
                    <p className="mt-0.5 text-base font-bold tabular-nums text-slate-900 dark:text-white">
                      {cls.learnerCount} Learners
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Attendance
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-base font-bold tabular-nums text-[#10B981]">
                      <CalendarCheck className="h-3.5 w-3.5" />
                      {cls.attendanceRate}%
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Average
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-base font-bold tabular-nums text-slate-900 dark:text-white">
                      <TrendingUp className="h-3.5 w-3.5 text-[#2563EB]" />
                      {cls.classAverage}%
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {atRiskCount > 0 ? (
                      <span className="font-medium text-red-600 dark:text-red-400">
                        {atRiskCount} learner below 50%
                      </span>
                    ) : (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        All learners on track
                      </span>
                    )}
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] group-hover:translate-x-0.5 transition-transform dark:text-blue-400">
                    Open Class
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
