import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { studentsAPI } from '@/services/api';

const defaultAttendance = [
  { month: 'Sep', rate: 95 }, { month: 'Oct', rate: 92 }, { month: 'Nov', rate: 88 },
  { month: 'Dec', rate: 90 }, { month: 'Jan', rate: 93 }, { month: 'Feb', rate: 91 }, { month: 'Mar', rate: 94 },
];
const defaultMonthly = [
  { month: 'Sep', present: 20, absent: 1, total: 21 }, { month: 'Oct', present: 21, absent: 2, total: 23 },
  { month: 'Nov', present: 18, absent: 3, total: 21 }, { month: 'Dec', present: 16, absent: 2, total: 18 },
  { month: 'Jan', present: 20, absent: 1, total: 21 }, { month: 'Feb', present: 19, absent: 2, total: 21 },
  { month: 'Mar', present: 20, absent: 1, total: 21 },
];

const AttendancePage = () => {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    studentsAPI.getMyProfile()
      .then((res) => setProfile(res.data))
      .catch(console.error);
  }, []);

  const attendanceData = profile?.attendanceData || defaultAttendance;
  const monthlyBreakdown = profile?.monthlyBreakdown || defaultMonthly;
  const overall = profile?.attendance ?? 94;
  const present = profile?.daysPresent ?? 134;
  const absent = profile?.daysAbsent ?? 12;

  return (
    <DashboardLayout>
      <BackButton />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Attendance Overview</h1>
        <p className="text-muted-foreground text-sm mt-1">Your attendance records and trends</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Overall Attendance', value: `${overall}%`, color: 'text-primary' },
          { label: 'Days Present', value: String(present), color: 'text-success' },
          { label: 'Days Absent', value: String(absent), color: 'text-destructive' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl border border-border shadow-card p-6 text-center">
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Attendance Trend">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis domain={[80, 100]} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="rate" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </DashboardCard>

        <DashboardCard title="Monthly Breakdown">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="present" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} name="Present" />
              <Bar dataKey="absent" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} name="Absent" />
            </BarChart>
          </ResponsiveContainer>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
};

export default AttendancePage;
