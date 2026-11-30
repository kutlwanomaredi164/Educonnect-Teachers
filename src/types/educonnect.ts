export type PageKey =
  | "dashboard"
  | "classes"
  | "class-details"
  | "attendance"
  | "assessments"
  | "marks"
  | "progress"
  | "reports"
  | "notifications"
  | "communication"
  | "learner-profile"
  | "profile";

export type AttendanceStatus = "present" | "absent" | "late";

export interface TeacherProfile {
  id: string;
  name: string;
  shortName: string;
  email: string;
  phone: string;
  role: string;
  school: string;
  department: string;
  employeeId: string;
  avatarUrl: string;
  subjects: string[];
}

export interface SchoolClass {
  id: string;
  name: string;
  subject: string;
  room: string;
  learnerCount: number;
  attendanceRate: number;
  classAverage: number;
  schedule: string;
  teacherName: string;
}

export interface LearnerSubjectAverage {
  subject: string;
  average: number;
}

export interface LearnerAssessmentRecord {
  id: string;
  title: string;
  subject: string;
  date: string;
  score: number;
  totalMarks: number;
  percentage: number;
  term: string;
}

export interface Learner {
  id: string;
  studentNumber: string;
  name: string;
  gender: "Male" | "Female";
  classId: string;
  className: string;
  dateOfBirth: string;
  parentName: string;
  parentRelation: string;
  parentPhone: string;
  parentEmail: string;
  attendanceRate: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  currentAverage: number;
  subjectAverages: LearnerSubjectAverage[];
  assessmentHistory: LearnerAssessmentRecord[];
  recentNotifications: {
    id: string;
    title: string;
    date: string;
    channel: "SMS" | "Email" | "WhatsApp";
  }[];
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  targetPage: PageKey;
  dueLabel: string;
}

export interface Assessment {
  id: string;
  title: string;
  subject: string;
  classId: string;
  className: string;
  term: "Term 1" | "Term 2" | "Term 3" | "Term 4";
  totalMarks: number;
  date: string;
  status: "Pending Grading" | "Graded" | "Scheduled";
  averageScore?: number;
}

export interface MarkEntry {
  learnerId: string;
  assessmentId: string;
  mark: number | null;
}

export interface CommunicationRecord {
  id: string;
  recipientName: string;
  learnerName: string;
  className: string;
  channel: "Email" | "SMS" | "WhatsApp";
  subject?: string;
  message: string;
  timestamp: string;
  status: "Delivered" | "Sent" | "Read";
}

export type NotificationCategory =
  | "Attendance Alerts"
  | "Uploaded Marks"
  | "Parent Replies"
  | "School Announcements";

export interface PortalNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  learnerId?: string;
  actionLabel?: string;
  targetPage?: PageKey;
}
