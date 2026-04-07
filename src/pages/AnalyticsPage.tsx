import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { mockStudents, mockPerformanceData, mockAttendanceData } from '@/data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';

const gradeDistribution = [
  { name: 'A+', value: 2 },
  { name: 'A', value: 3 },
  { name: 'B+', value: 2 },
  { name: 'B', value: 1 },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--success))', 'hsl(var(--warning))', 'hsl(var(--accent))'];

const AnalyticsPage = () => (
  <DashboardLayout>
    <BackButton />
    <div className="mb-8">
      <h1 className="text-2xl font-bold text-foreground">Academic Analytics</h1>
      <p className="text-muted-foreground text-sm mt-1">Class-wide performance insights</p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      {[
        { label: 'Class Average', value: '87%', color: 'text-primary' },
        { label: 'Avg Attendance', value: '92%', color: 'text-success' },
        { label: 'Total Students', value: mockStudents.length.toString(), color: 'text-accent-foreground' },
      ].map((stat, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
          className="bg-card rounded-xl border border-border shadow-card p-6 text-center">
          <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
        </motion.div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <DashboardCard title="Subject Performance (Class Average)">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={mockPerformanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="subject" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
            <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
            <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
            <Bar dataKey="score" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </DashboardCard>

      <DashboardCard title="Grade Distribution">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={gradeDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
              {gradeDistribution.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </DashboardCard>
    </div>

    <DashboardCard title="Attendance Trend (Class)">
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={mockAttendanceData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
          <YAxis domain={[80, 100]} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
          <Area type="monotone" dataKey="rate" stroke="hsl(var(--success))" fill="hsl(var(--success))" fillOpacity={0.1} strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </DashboardCard>
  </DashboardLayout>
);

export default AnalyticsPage;
