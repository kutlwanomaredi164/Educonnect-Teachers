import React, { createContext, useContext, useEffect, useState } from "react";
import {
  Assessment,
  AttendanceStatus,
  CommunicationRecord,
  Learner,
  MarkEntry,
  PageKey,
  PortalNotification,
  SchoolClass,
  TaskItem,
} from "@/src/types/educonnect";
import {
  INITIAL_ASSESSMENTS,
  INITIAL_CLASSES,
  INITIAL_COMMUNICATIONS,
  INITIAL_LEARNERS,
  INITIAL_MARKS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TASKS,
} from "@/src/data/mockData";

interface PortalContextValue {
  currentPage: PageKey;
  navigate: (page: PageKey, options?: { classId?: string; learnerId?: string; assessmentId?: string }) => void;
  selectedClassId: string;
  setSelectedClassId: (id: string) => void;
  selectedLearnerId: string;
  setSelectedLearnerId: (id: string) => void;
  selectedAssessmentId: string;
  setSelectedAssessmentId: (id: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (val: boolean) => void;
  isLoggedOut: boolean;
  setIsLoggedOut: (val: boolean) => void;

  classes: SchoolClass[];
  learners: Learner[];
  tasks: TaskItem[];
  toggleTask: (taskId: string) => void;
  assessments: Assessment[];
  createAssessment: (assessment: Omit<Assessment, "id" | "status">) => void;
  marks: MarkEntry[];
  updateMark: (learnerId: string, assessmentId: string, mark: number | null) => void;
  bulkUpdateMarks: (assessmentId: string, updates: { learnerId: string; mark: number }[]) => void;

  attendanceRecords: Record<string, Record<string, AttendanceStatus>>;
  setLearnerAttendance: (key: string, learnerId: string, status: AttendanceStatus) => void;
  markAllPresent: (key: string, learnerIds: string[]) => void;

  communications: CommunicationRecord[];
  addCommunication: (record: Omit<CommunicationRecord, "id" | "timestamp" | "status">) => void;

  notifications: PortalNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageKey>("dashboard");
  const [selectedClassId, setSelectedClassId] = useState<string>("cls-8a");
  const [selectedLearnerId, setSelectedLearnerId] = useState<string>("lrn-101");
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<string>("asm-1");

  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isLoggedOut, setIsLoggedOut] = useState<boolean>(false);

  const [classes] = useState<SchoolClass[]>(INITIAL_CLASSES);
  const [learners] = useState<Learner[]>(INITIAL_LEARNERS);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [assessments, setAssessments] = useState<Assessment[]>(INITIAL_ASSESSMENTS);
  const [marks, setMarks] = useState<MarkEntry[]>(INITIAL_MARKS);
  const [communications, setCommunications] = useState<CommunicationRecord[]>(INITIAL_COMMUNICATIONS);
  const [notifications, setNotifications] = useState<PortalNotification[]>(INITIAL_NOTIFICATIONS);

  const [attendanceRecords, setAttendanceRecords] = useState<
    Record<string, Record<string, AttendanceStatus>>
  >(() => {
    const today = "2026-11-30";
    const initial: Record<string, Record<string, AttendanceStatus>> = {};
    INITIAL_CLASSES.forEach((cls) => {
      const key = `${cls.id}_${today}`;
      initial[key] = {};
      INITIAL_LEARNERS.filter((l) => l.classId === cls.id).forEach((l, idx) => {
        if (l.id === "lrn-101") initial[key][l.id] = "absent";
        else if (l.id === "lrn-201") initial[key][l.id] = "late";
        else if (idx === 4) initial[key][l.id] = "late";
        else initial[key][l.id] = "present";
      });
    });
    return initial;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  const navigate = (
    page: PageKey,
    options?: { classId?: string; learnerId?: string; assessmentId?: string }
  ) => {
    if (options?.classId) setSelectedClassId(options.classId);
    if (options?.learnerId) setSelectedLearnerId(options.learnerId);
    if (options?.assessmentId) setSelectedAssessmentId(options.assessmentId);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const createAssessment = (assessment: Omit<Assessment, "id" | "status">) => {
    const newId = `asm-${Date.now()}`;
    const created: Assessment = {
      ...assessment,
      id: newId,
      status: "Pending Grading",
    };
    setAssessments((prev) => [created, ...prev]);
    setSelectedClassId(created.classId);
    setSelectedAssessmentId(newId);
  };

  const updateMark = (learnerId: string, assessmentId: string, mark: number | null) => {
    setMarks((prev) => {
      const exists = prev.find(
        (m) => m.learnerId === learnerId && m.assessmentId === assessmentId
      );
      if (exists) {
        return prev.map((m) =>
          m.learnerId === learnerId && m.assessmentId === assessmentId
            ? { ...m, mark }
            : m
        );
      }
      return [...prev, { learnerId, assessmentId, mark }];
    });
  };

  const bulkUpdateMarks = (
    assessmentId: string,
    updates: { learnerId: string; mark: number }[]
  ) => {
    setMarks((prev) => {
      const next = [...prev];
      updates.forEach(({ learnerId, mark }) => {
        const idx = next.findIndex(
          (m) => m.learnerId === learnerId && m.assessmentId === assessmentId
        );
        if (idx >= 0) {
          next[idx] = { ...next[idx], mark };
        } else {
          next.push({ learnerId, assessmentId, mark });
        }
      });
      return next;
    });
  };

  const setLearnerAttendance = (
    key: string,
    learnerId: string,
    status: AttendanceStatus
  ) => {
    setAttendanceRecords((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || {}),
        [learnerId]: status,
      },
    }));
  };

  const markAllPresent = (key: string, learnerIds: string[]) => {
    setAttendanceRecords((prev) => {
      const updated = { ...(prev[key] || {}) };
      learnerIds.forEach((id) => {
        updated[id] = "present";
      });
      return { ...prev, [key]: updated };
    });
  };

  const addCommunication = (
    record: Omit<CommunicationRecord, "id" | "timestamp" | "status">
  ) => {
    const newComm: CommunicationRecord = {
      ...record,
      id: `comm-${Date.now()}`,
      timestamp: "Just now",
      status: "Delivered",
    };
    setCommunications((prev) => [newComm, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <PortalContext.Provider
      value={{
        currentPage,
        navigate,
        selectedClassId,
        setSelectedClassId,
        selectedLearnerId,
        setSelectedLearnerId,
        selectedAssessmentId,
        setSelectedAssessmentId,
        isDarkMode,
        toggleDarkMode,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        isLoggedOut,
        setIsLoggedOut,
        classes,
        learners,
        tasks,
        toggleTask,
        assessments,
        createAssessment,
        marks,
        updateMark,
        bulkUpdateMarks,
        attendanceRecords,
        setLearnerAttendance,
        markAllPresent,
        communications,
        addCommunication,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error("usePortal must be used inside PortalProvider");
  return ctx;
}
