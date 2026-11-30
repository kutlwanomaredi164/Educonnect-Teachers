import React from "react";
import {
  Mail,
  Phone,
  Building2,
  BookOpen,
  Moon,
  Sun,
  ShieldCheck,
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
import { TeacherAvatar } from "@/src/components/common/TeacherAvatar";

export function ProfilePage() {
  const { classes, isDarkMode, toggleDarkMode, navigate } = usePortal();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Teacher Profile
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Educator details, assigned classes, and portal display preferences
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardContent className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <TeacherAvatar size="lg" />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {TEACHER_PROFILE.name}
                  </h2>
                  <Badge variant="success">
                    <ShieldCheck className="h-3 w-3" />
                    Verified Educator
                  </Badge>
                </div>
                <p className="text-sm font-medium text-[#2563EB] dark:text-blue-400">
                  {TEACHER_PROFILE.role}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Staff ID: {TEACHER_PROFILE.employeeId}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800">
              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Mail className="h-3.5 w-3.5" />
                  School Email
                </span>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {TEACHER_PROFILE.email}
                </p>
              </div>

              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Phone className="h-3.5 w-3.5" />
                  Phone Number
                </span>
                <p className="font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
                  {TEACHER_PROFILE.phone}
                </p>
              </div>

              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <Building2 className="h-3.5 w-3.5" />
                  School & Department
                </span>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {TEACHER_PROFILE.school} · {TEACHER_PROFILE.department}
                </p>
              </div>

              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  Subjects Taught
                </span>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {TEACHER_PROFILE.subjects.join(" · ")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Portal Preferences</CardTitle>
            <CardDescription>
              Customize workspace appearance and notification defaults
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  Appearance Theme
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Currently using {isDarkMode ? "Dark Mode" : "Light Mode"}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={toggleDarkMode}>
                {isDarkMode ? (
                  <>
                    <Sun className="h-4 w-4" />
                    Light
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" />
                    Dark
                  </>
                )}
              </Button>
            </div>

            <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Assigned Classes ({classes.length})
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {classes.map((c) => (
                  <Button
                    key={c.id}
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      navigate("class-details", { classId: c.id })
                    }
                  >
                    {c.name}
                  </Button>
                ))}
              </div>
            </div>

            <Button
              className="w-full"
              onClick={() => toast.success("Profile preferences saved")}
            >
              Save Preferences
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
