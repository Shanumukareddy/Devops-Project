// Mock data for the Student Management System

export const mockStudents = [
  { id: 's1', name: 'Alex Johnson', email: 'alex@school.com', grade: 'A', attendance: 94, avatar: '', class: '10A', gpa: 3.8 },
  { id: 's2', name: 'Maria Garcia', email: 'maria@school.com', grade: 'A+', attendance: 98, avatar: '', class: '10A', gpa: 3.95 },
  { id: 's3', name: 'James Wilson', email: 'james@school.com', grade: 'B+', attendance: 87, avatar: '', class: '10B', gpa: 3.4 },
  { id: 's4', name: 'Emma Brown', email: 'emma@school.com', grade: 'A', attendance: 92, avatar: '', class: '10A', gpa: 3.7 },
  { id: 's5', name: 'Liam Davis', email: 'liam@school.com', grade: 'B', attendance: 80, avatar: '', class: '10B', gpa: 3.0 },
  { id: 's6', name: 'Sophia Martinez', email: 'sophia@school.com', grade: 'A+', attendance: 96, avatar: '', class: '10C', gpa: 3.9 },
  { id: 's7', name: 'Noah Anderson', email: 'noah@school.com', grade: 'B+', attendance: 89, avatar: '', class: '10C', gpa: 3.5 },
  { id: 's8', name: 'Olivia Taylor', email: 'olivia@school.com', grade: 'A', attendance: 91, avatar: '', class: '10A', gpa: 3.75 },
];

export const mockTasks = [
  { id: 't1', title: 'Math Assignment - Chapter 5', description: 'Complete exercises 1-20 from Chapter 5', deadline: '2026-04-05', priority: 'high' as const, assignedTo: 'all', createdBy: 'Dr. Sarah Mitchell', createdAt: '2026-03-28' },
  { id: 't2', title: 'Science Lab Report', description: 'Write a detailed lab report on the photosynthesis experiment', deadline: '2026-04-10', priority: 'medium' as const, assignedTo: 'all', createdBy: 'Dr. Sarah Mitchell', createdAt: '2026-03-27' },
  { id: 't3', title: 'English Essay', description: 'Write a 500-word essay on "The Impact of Technology"', deadline: '2026-04-08', priority: 'high' as const, assignedTo: '10A', createdBy: 'Dr. Sarah Mitchell', createdAt: '2026-03-26' },
  { id: 't4', title: 'History Presentation', description: 'Prepare a 10-minute presentation on World War II', deadline: '2026-04-15', priority: 'low' as const, assignedTo: 'all', createdBy: 'Dr. Sarah Mitchell', createdAt: '2026-03-25' },
];

export const mockPerformanceData = [
  { subject: 'Math', score: 85 },
  { subject: 'Science', score: 92 },
  { subject: 'English', score: 78 },
  { subject: 'History', score: 88 },
  { subject: 'Art', score: 95 },
  { subject: 'PE', score: 90 },
];

export const mockAttendanceData = [
  { month: 'Sep', rate: 95 },
  { month: 'Oct', rate: 92 },
  { month: 'Nov', rate: 88 },
  { month: 'Dec', rate: 90 },
  { month: 'Jan', rate: 93 },
  { month: 'Feb', rate: 91 },
  { month: 'Mar', rate: 94 },
];

export const mockActivities = [
  { id: 1, text: 'New assignment posted: Math Chapter 5', time: '2 hours ago', type: 'task' as const },
  { id: 2, text: 'Maria Garcia scored 98% in Science', time: '4 hours ago', type: 'achievement' as const },
  { id: 3, text: 'Attendance updated for Class 10A', time: '5 hours ago', type: 'attendance' as const },
  { id: 4, text: 'New student enrolled: Noah Anderson', time: '1 day ago', type: 'enrollment' as const },
  { id: 5, text: 'English Essay deadline extended', time: '1 day ago', type: 'task' as const },
];

export const mockCalendarEvents = [
  { id: 'e1', title: 'Math Assignment Due', date: '2026-04-05', type: 'deadline' as const },
  { id: 'e2', title: 'Science Lab Report Due', date: '2026-04-10', type: 'deadline' as const },
  { id: 'e3', title: 'Parent-Teacher Meeting', date: '2026-04-12', type: 'event' as const },
  { id: 'e4', title: 'History Presentation Due', date: '2026-04-15', type: 'deadline' as const },
  { id: 'e5', title: 'Mid-Term Exams Start', date: '2026-04-20', type: 'exam' as const },
];

export const mockStudentTasks = [
  { id: 'st1', taskId: 't1', title: 'Math Assignment - Chapter 5', completed: false, notes: 'Need to review formulas first', deadline: '2026-04-05', priority: 'high' as const },
  { id: 'st2', taskId: 't2', title: 'Science Lab Report', completed: true, notes: 'Submitted on March 28', deadline: '2026-04-10', priority: 'medium' as const },
  { id: 'st3', taskId: 't3', title: 'English Essay', completed: false, notes: '', deadline: '2026-04-08', priority: 'high' as const },
  { id: 'st4', taskId: 't4', title: 'History Presentation', completed: false, notes: 'Group project with Emma', deadline: '2026-04-15', priority: 'low' as const },
];
