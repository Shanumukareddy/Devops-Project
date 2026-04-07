import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { Search, Eye } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { studentsAPI } from '@/services/api';

interface Student {
  id: string;
  name: string;
  email: string;
  class: string;
  grade: string;
  attendance: number;
  gpa: number;
  avatar: string;
}

const StudentsPage = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('all');

  useEffect(() => {
    studentsAPI.getAll()
      .then((res) => setStudents(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = students.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    const matchClass = filterClass === 'all' || s.class === filterClass;
    return matchSearch && matchClass;
  });

  const classes = [...new Set(students.map((s) => s.class))];

  return (
    <DashboardLayout>
      <BackButton />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Students</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage and view student information</p>
      </div>

      <DashboardCard title={`All Students (${filtered.length})`} action={
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="pl-9 pr-4 py-2 rounded-lg bg-secondary text-sm text-foreground border-none outline-none focus:ring-2 focus:ring-primary/30 w-48"
            />
          </div>
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="px-3 py-2 rounded-lg bg-secondary text-sm text-foreground border-none outline-none"
          >
            <option value="all">All Classes</option>
            {classes.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      }>
        {loading ? (
          <p className="text-sm text-muted-foreground text-center py-8">Loading students...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Student</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Class</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Grade</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Attendance</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">GPA</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((student, i) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold" style={{ color: 'hsl(0,0%,100%)' }}>
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{student.name}</p>
                          <p className="text-xs text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">{student.class}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary">{student.grade}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div className="h-full rounded-full bg-success" style={{ width: `${student.attendance}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{student.attendance}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground">{student.gpa}</td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/students/${student.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-primary hover:bg-primary/10 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </Link>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </DashboardCard>
    </DashboardLayout>
  );
};

export default StudentsPage;
