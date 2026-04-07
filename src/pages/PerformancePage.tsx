import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { studentsAPI } from '@/services/api';

const defaultPerf = [
  { subject: 'Math', score: 85 }, { subject: 'Science', score: 92 },
  { subject: 'English', score: 78 }, { subject: 'History', score: 88 },
  { subject: 'Art', score: 95 }, { subject: 'PE', score: 90 },
];
const defaultGradeHistory = [
  { semester: 'Fall 2024', gpa: 3.5 }, { semester: 'Spring 2025', gpa: 3.6 },
  { semester: 'Fall 2025', gpa: 3.7 }, { semester: 'Spring 2026', gpa: 3.8 },
];

const PerformancePage = () => {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    studentsAPI.getMyProfile()
      .then((res) => setProfile(res.data))
      .catch(console.error);
  }, []);

  const performanceData = profile?.performanceData || defaultPerf;
  const gradeHistory = profile?.gradeHistory || defaultGradeHistory;

  return (
    <DashboardLayout>
      <BackButton />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Academic Performance</h1>
        <p className="text-muted-foreground text-sm mt-1">Your grades and subject-wise performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Current GPA', value: profile?.gpa ? String(profile.gpa) : '3.8', color: 'text-primary' },
          { label: 'Grade', value: profile?.grade || 'A', color: 'text-success' },
          { label: 'Class Rank', value: profile?.classRank ? `#${profile.classRank}` : '#4', color: 'text-accent-foreground' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl border border-border shadow-card p-6 text-center">
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <DashboardCard title="Subject-wise Performance">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="subject" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="score" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DashboardCard>

        <DashboardCard title="Skills Radar">
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={performanceData}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
              <Radar dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </DashboardCard>
      </div>

      <DashboardCard title="GPA History">
        <div className="space-y-3">
          {gradeHistory.map((item: any, i: number) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors">
              <span className="text-sm text-foreground">{item.semester}</span>
              <span className="text-sm font-semibold text-primary">{item.gpa}</span>
            </motion.div>
          ))}
        </div>
      </DashboardCard>
    </DashboardLayout>
  );
};

export default PerformancePage;
