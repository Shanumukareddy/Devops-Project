import { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { useAuth } from './AuthContext';

export type NotificationType = 'task_assigned' | 'deadline_approaching' | 'task_overdue' | 'task_created' | 'general';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  timestamp: string;
  link?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const studentNotifications: Notification[] = [
  { id: 'n1', title: 'New Task Assigned', message: 'Math Assignment - Chapter 5 has been assigned', type: 'task_assigned', read: false, timestamp: '2026-03-31T10:00:00', link: '/task/t1' },
  { id: 'n2', title: 'Deadline Approaching', message: 'English Essay is due in 2 days', type: 'deadline_approaching', read: false, timestamp: '2026-03-30T14:00:00', link: '/task/t3' },
  { id: 'n3', title: 'Task Overdue', message: 'Science Lab Report was due yesterday', type: 'task_overdue', read: true, timestamp: '2026-03-29T09:00:00', link: '/task/t2' },
  { id: 'n4', title: 'New Task Assigned', message: 'History Presentation has been posted', type: 'task_assigned', read: false, timestamp: '2026-03-28T11:00:00', link: '/task/t4' },
];

const teacherNotifications: Notification[] = [
  { id: 'n5', title: 'Task Created', message: 'Math Assignment - Chapter 5 was posted successfully', type: 'task_created', read: false, timestamp: '2026-03-31T09:00:00', link: '/tasks' },
  { id: 'n6', title: 'Deadline Reminder', message: 'English Essay deadline is in 2 days', type: 'deadline_approaching', read: false, timestamp: '2026-03-30T08:00:00', link: '/tasks' },
  { id: 'n7', title: 'Update', message: '3 new students enrolled this week', type: 'general', read: true, timestamp: '2026-03-29T16:00:00', link: '/students' },
];

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const activeNotifications = useMemo(() => {
    const base = user?.role === 'teacher' ? teacherNotifications : studentNotifications;
    const custom = notifications.filter(n => !base.find(b => b.id === n.id));
    return [...base.map(b => {
      const override = notifications.find(n => n.id === b.id);
      return override || b;
    }), ...custom];
  }, [user?.role, notifications]);

  const unreadCount = activeNotifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => {
      const exists = prev.find(n => n.id === id);
      if (exists) return prev.map(n => n.id === id ? { ...n, read: true } : n);
      const base = (user?.role === 'teacher' ? teacherNotifications : studentNotifications).find(n => n.id === id);
      if (base) return [...prev, { ...base, read: true }];
      return prev;
    });
  };

  const markAllAsRead = () => {
    setNotifications(activeNotifications.map(n => ({ ...n, read: true })));
  };

  return (
    <NotificationContext.Provider value={{ notifications: activeNotifications, unreadCount, markAsRead, markAllAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
};
