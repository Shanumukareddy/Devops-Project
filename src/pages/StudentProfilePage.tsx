import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { useParams, Link } from 'react-router-dom';
import { Mail, BookOpen } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useEffect, useState } from 'react';
import { studentsAPI } from '@/services/api';

const StudentProfilePage = () => {
  const { id } = useParams();
  const [student, setStudent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    studentsAPI.getById(id)
      .then((res) => setStudent(res.data))
      .catch(() => setStudent(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-muted-foreground text-center py-20">Loading student...</p>
      </DashboardLayout>
    );
  }

  if (!student) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <p className="text-muted-foreground">Student not found</p>
          <Link to="/students" className="text-primary text-sm mt-2 inline-block">← Back to students</Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <BackButton />

      {/* Profile Header */}
      <div className="bg-card rounded-xl border border-border shadow-card p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-2xl font-bold" style={{ color: 'hsl(0,0%,100%)' }}>
            {student.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">{student.name}</h1>
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{student.email}</span>
              <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" />Class {student.class}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-center px-4 py-2 rounded-lg bg-secondary">
              <p className="text-lg font-bold text-foreground">{student.grade}</p>
              <p className="text-xs text-muted-foreground">Grade</p>
            </div>
            <div className="text-center px-4 py-2 rounded-lg bg-secondary">
              <p className="text-lg font-bold text-foreground">{student.gpa}</p>
              <p className="text-xs text-muted-foreground">GPA</p>
            </div>
            <div className="text-center px-4 py-2 rounded-lg bg-secondary">
              <p className="text-lg font-bold text-foreground">{student.attendance}%</p>
              <p className="text-xs text-muted-foreground">Attendance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Note about privacy */}
      <div className="bg-info/10 border border-info/20 rounded-lg p-3 mb-6">
        <p className="text-xs text-info">🔒 You are viewing academic data only. Student task progress and personal notes are private.</p>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Academic Performance">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={student.performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="subject" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="score" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DashboardCard>

        <DashboardCard title="Attendance History">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={student.attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis domain={[80, 100]} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }} />
              <Line type="monotone" dataKey="rate" stroke="hsl(var(--success))" strokeWidth={2} dot={{ fill: 'hsl(var(--success))' }} />
            </LineChart>
          </ResponsiveContainer>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
};

export default StudentProfilePage;
