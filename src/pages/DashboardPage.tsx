import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard, DashboardCard } from '@/components/dashboard/DashboardCards';
import { Users, UserCheck, ClipboardList, TrendingUp, BookOpen, Clock, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from 'recharts';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { PerformanceGauge } from '@/components/dashboard/PerformanceGauge';
import { useEffect, useState } from 'react';
import { dashboardAPI } from '@/services/api';

const chartTooltipStyle = {
  background: 'hsla(230, 25%, 12%, 0.9)',
  border: '1px solid hsla(230, 20%, 25%, 0.3)',
  borderRadius: '12px',
  fontSize: '12px',
  backdropFilter: 'blur(10px)',
  color: '#fff',
};

const defaultPerf = [
  { subject: 'Math', score: 85 }, { subject: 'Science', score: 92 },
  { subject: 'English', score: 78 }, { subject: 'History', score: 88 },
  { subject: 'Art', score: 95 }, { subject: 'PE', score: 90 },
];
const defaultAttendance = [
  { month: 'Sep', rate: 95 }, { month: 'Oct', rate: 92 }, { month: 'Nov', rate: 88 },
  { month: 'Dec', rate: 90 }, { month: 'Jan', rate: 93 }, { month: 'Feb', rate: 91 }, { month: 'Mar', rate: 94 },
];

const TeacherDashboard = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    dashboardAPI.teacher()
      .then((res) => setData(res.data))
      .catch(() => setData(null));
  }, []);

  const stats = data?.stats || {};
  const performanceData = data?.performanceData || defaultPerf;
  const attendanceData = data?.attendanceData || defaultAttendance;
  const activities = data?.activities || [];

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">Teacher Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Welcome back, here's your overview</p>
        </div>
        <PerformanceGauge value={87} size={140} label="Class Avg" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Students" value={stats.totalStudents ?? '—'} icon={Users} gradient="primary" change="+3 this month" to="/students" sparkData={[40, 55, 48, 62, 58, 70, 65]} />
        <StatCard title="Total Teachers" value={stats.totalTeachers ?? '—'} icon={UserCheck} gradient="info" change="2 departments" sparkData={[10, 11, 11, 12, 12, 12, 12]} />
        <StatCard title="Tasks Posted" value={stats.totalTasks ?? '—'} icon={ClipboardList} gradient="warning" change="4 this week" to="/tasks" sparkData={[15, 18, 20, 19, 22, 23, 24]} />
        <StatCard title="Avg Performance" value={stats.avgPerformance ?? '87%'} icon={TrendingUp} gradient="success" change="+2.3% from last month" to="/analytics" sparkData={[80, 82, 84, 83, 85, 86, 87]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <DashboardCard title="Student Performance">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsla(230, 20%, 25%, 0.3)" />
              <XAxis dataKey="subject" tick={{ fontSize: 12, fill: 'hsl(230, 15%, 55%)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(230, 15%, 55%)' }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="score" fill="hsl(233, 100%, 68%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DashboardCard>

        <DashboardCard title="Attendance Analytics">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsla(230, 20%, 25%, 0.3)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(230, 15%, 55%)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(230, 15%, 55%)' }} domain={[80, 100]} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Area type="monotone" dataKey="rate" stroke="#4DEEC8" fill="#4DEEC8" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </DashboardCard>
      </div>

      <DashboardCard title="Recent Activity">
        <div className="space-y-3">
          {(activities.length > 0 ? activities : [
            { id: 1, text: 'Loading recent activity...', time: '', type: 'task' },
          ]).map((activity: any, i: number) => (
            <motion.div
              key={activity.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors"
            >
              <div className={`w-2 h-2 rounded-full shrink-0 ${
                activity.type === 'task' ? 'bg-primary' :
                activity.type === 'achievement' ? 'bg-accent' :
                activity.type === 'attendance' ? 'bg-warning' : 'bg-info'
              }`} />
              <p className="text-sm text-foreground flex-1">{activity.text}</p>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      </DashboardCard>
    </>
  );
};

const StudentDashboard = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    dashboardAPI.student()
      .then((res) => setData(res.data))
      .catch(() => setData(null));
  }, []);

  const stats = data?.stats || {};
  const performanceData = data?.performanceData || defaultPerf;
  const attendanceData = data?.attendanceData || defaultAttendance;
  const upcomingDeadlines = data?.upcomingDeadlines || [];

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">My Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Track your academic progress</p>
        </div>
        <PerformanceGauge value={92} size={140} label="My Score" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Tasks Completed" value={stats.tasksCompleted ?? '—'} icon={CheckCircle} gradient="success" change="2 this week" to="/my-tasks" sparkData={[3, 4, 5, 5, 6, 7, 8]} />
        <StatCard title="Pending Tasks" value={stats.pendingTasks ?? '—'} icon={Clock} gradient="warning" change="Due this week" to="/my-tasks?filter=pending" sparkData={[5, 4, 4, 3, 3, 3, 3]} />
        <StatCard title="Attendance" value={stats.attendance ?? '—'} icon={BookOpen} gradient="primary" change="Above average" to="/attendance" sparkData={[90, 92, 88, 94, 91, 93, 94]} />
        <StatCard title="Performance" value={stats.grade ?? '—'} icon={TrendingUp} gradient="info" change={`GPA: ${stats.gpa ?? '—'}`} to="/performance" sparkData={[75, 78, 82, 80, 85, 88, 92]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <DashboardCard title="My Performance">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsla(230, 20%, 25%, 0.3)" />
              <XAxis dataKey="subject" tick={{ fontSize: 12, fill: 'hsl(230, 15%, 55%)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(230, 15%, 55%)' }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="score" fill="#4DEEC8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DashboardCard>

        <DashboardCard title="Attendance Trend">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsla(230, 20%, 25%, 0.3)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(230, 15%, 55%)' }} />
              <YAxis domain={[80, 100]} tick={{ fontSize: 12, fill: 'hsl(230, 15%, 55%)' }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Line type="monotone" dataKey="rate" stroke="hsl(233, 100%, 68%)" strokeWidth={2} dot={{ fill: 'hsl(233, 100%, 68%)' }} />
            </LineChart>
          </ResponsiveContainer>
        </DashboardCard>
      </div>

      <DashboardCard title="Upcoming Deadlines">
        <div className="space-y-3">
          {(upcomingDeadlines.length > 0 ? upcomingDeadlines : [
            { title: 'No upcoming deadlines', date: '', priority: 'low' },
          ]).map((item: any, i: number) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-colors"
            >
              <div className={`w-2 h-2 rounded-full shrink-0 ${
                item.priority === 'high' ? 'bg-destructive' : item.priority === 'medium' ? 'bg-warning' : 'bg-accent'
              }`} />
              <p className="text-sm text-foreground flex-1">{item.title}</p>
              <span className="text-xs text-muted-foreground">{item.date}</span>
            </motion.div>
          ))}
        </div>
      </DashboardCard>
    </>
  );
};

const DashboardPage = () => {
  const { user } = useAuth();
  return (
    <DashboardLayout>
      {user?.role === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />}
    </DashboardLayout>
  );
};

export default DashboardPage;
