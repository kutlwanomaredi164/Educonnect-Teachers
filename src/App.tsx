/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Toaster, toast } from "sonner";
import { LogIn } from "lucide-react";
import { PortalProvider, usePortal } from "@/src/context/PortalContext";
import { Sidebar } from "@/src/components/layout/Sidebar";
import { TopNav } from "@/src/components/layout/TopNav";
import { DashboardPage } from "@/src/pages/DashboardPage";
import { ClassesPage } from "@/src/pages/ClassesPage";
import { ClassDetailsPage } from "@/src/pages/ClassDetailsPage";
import { AttendancePage } from "@/src/pages/AttendancePage";
import { AssessmentsPage } from "@/src/pages/AssessmentsPage";
import { MarksPage } from "@/src/pages/MarksPage";
import { ProgressTrackerPage } from "@/src/pages/ProgressTrackerPage";
import { ReportsPage } from "@/src/pages/ReportsPage";
import { NotificationsPage } from "@/src/pages/NotificationsPage";
import { ParentCommunicationPage } from "@/src/pages/ParentCommunicationPage";
import { LearnerProfilePage } from "@/src/pages/LearnerProfilePage";
import { ProfilePage } from "@/src/pages/ProfilePage";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";

function PortalShell() {
  const {
    currentPage,
    isDarkMode,
    isLoggedOut,
    setIsLoggedOut,
    navigate,
  } = usePortal();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  if (isLoggedOut) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-xs">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                <path d="M8 7h8" />
                <path d="M8 11h6" />
              </svg>
            </div>
            <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              Signed out of EduConnect
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Your session has ended safely. Sign back in to continue managing your classes.
            </p>
            <Button
              className="mt-6 w-full"
              onClick={() => {
                setIsLoggedOut(false);
                navigate("dashboard");
                toast.success("Welcome back, Mr Mokoena");
              }}
            >
              <LogIn className="h-4 w-4" />
              Sign Back In as Mr Mokoena
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "classes":
        return <ClassesPage />;
      case "class-details":
        return <ClassDetailsPage />;
      case "attendance":
        return <AttendancePage />;
      case "assessments":
        return <AssessmentsPage />;
      case "marks":
        return <MarksPage />;
      case "progress":
        return <ProgressTrackerPage />;
      case "reports":
        return <ReportsPage />;
      case "notifications":
        return <NotificationsPage />;
      case "communication":
        return <ParentCommunicationPage />;
      case "learner-profile":
        return <LearnerProfilePage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-[#090d16] dark:text-slate-100">
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onRequestLogout={() => setLogoutDialogOpen(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onRequestLogout={() => setLogoutDialogOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1360px]">{renderPage()}</div>
        </main>
      </div>

      {/* Logout Confirmation Dialog */}
      <Dialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Log out of EduConnect?</DialogTitle>
            <DialogDescription>
              You will be signed out of Mr. Thabiso Mokoena's Teacher Portal session.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={() => setLogoutDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setLogoutDialogOpen(false);
                setIsLoggedOut(true);
              }}
            >
              Confirm Logout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toaster
        theme={isDarkMode ? "dark" : "light"}
        position="top-right"
        richColors
      />
    </div>
  );
}

export default function App() {
  return (
    <PortalProvider>
      <PortalShell />
    </PortalProvider>
  );
}
