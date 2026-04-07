import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { useState, useMemo, useEffect } from 'react';
import { Plus, Calendar, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { tasksAPI } from '@/services/api';

const priorityColors = {
  high: 'bg-destructive/10 text-destructive',
  medium: 'bg-warning/10 text-warning',
  low: 'bg-success/10 text-success',
};

const TaskPostingPage = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', deadline: '', priority: 'medium' as 'high' | 'medium' | 'low', assignedTo: 'all' });

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');
  const [deadline, setDeadline] = useState('all');

  const hasActiveFilters = search !== '' || status !== 'all' || priority !== 'all' || deadline !== 'all';
  const clearFilters = () => { setSearch(''); setStatus('all'); setPriority('all'); setDeadline('all'); };

  useEffect(() => {
    tasksAPI.getAll()
      .then((res) => setTasks(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredTasks = useMemo(() => {
    const now = new Date();
    return tasks.filter((t) => {
      if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (priority !== 'all' && t.priority !== priority) return false;
      if (deadline === 'upcoming' && new Date(t.deadline) <= now) return false;
      if (deadline === 'overdue' && new Date(t.deadline) > now) return false;
      return true;
    });
  }, [tasks, search, priority, deadline]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await tasksAPI.create(form);
      setTasks([res.data, ...tasks]);
      setShowForm(false);
      setForm({ title: '', description: '', deadline: '', priority: 'medium', assignedTo: 'all' });
    } catch (err) {
      console.error('Failed to create task:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <BackButton />
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Task Management</h1>
          <p className="text-muted-foreground text-sm mt-1">Create and manage assignments for students</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-sm font-semibold shadow-md hover:shadow-lg transition-all"
          style={{ color: 'hsl(0,0%,100%)' }}
        >
          <Plus className="w-4 h-4" />
          New Task
        </button>
      </div>

      <div className="bg-info/10 border border-info/20 rounded-lg p-3 mb-6 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-info mt-0.5 shrink-0" />
        <p className="text-xs text-info">You can post tasks and set deadlines. Student task completion and personal progress are private and cannot be viewed.</p>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <DashboardCard title="Create New Task" className="mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Title</label>
                  <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30" placeholder="Assignment title" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Deadline</label>
                  <input type="date" required value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1.5">Description</label>
                <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="Describe the assignment..." />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Priority</label>
                  <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as any })} className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none">
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1.5">Assign To</label>
                  <select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none">
                    <option value="all">All Students</option>
                    <option value="10A">Class 10A</option>
                    <option value="10B">Class 10B</option>
                    <option value="10C">Class 10C</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={submitting} className="px-6 py-2.5 rounded-lg gradient-primary text-sm font-semibold shadow-md disabled:opacity-60" style={{ color: 'hsl(0,0%,100%)' }}>
                  {submitting ? 'Creating...' : 'Create Task'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-lg bg-secondary text-sm font-medium text-foreground">Cancel</button>
              </div>
            </form>
          </DashboardCard>
        </motion.div>
      )}

      <TaskFilters
        search={search} onSearchChange={setSearch}
        status={status} onStatusChange={setStatus}
        priority={priority} onPriorityChange={setPriority}
        deadline={deadline} onDeadlineChange={setDeadline}
        onClear={clearFilters} hasActiveFilters={hasActiveFilters}
      />

      <DashboardCard title={`Posted Tasks (${filteredTasks.length})`}>
        {loading ? (
          <p className="text-sm text-muted-foreground text-center py-8">Loading tasks...</p>
        ) : (
          <div className="space-y-3">
            {filteredTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No tasks match your filters.</p>
            ) : filteredTasks.map((task, i) => (
              <motion.div
                key={task.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-lg border border-border/50 hover:border-border transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{task.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 truncate">{task.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2 py-1 rounded-md text-xs font-medium capitalize ${priorityColors[task.priority as keyof typeof priorityColors]}`}>{task.priority}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><Calendar className="w-3 h-3" />{task.deadline}</span>
                  <span className="px-2 py-1 rounded-md text-xs bg-secondary text-muted-foreground">{task.assignedTo === 'all' ? 'All' : task.assignedTo}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </DashboardCard>
    </DashboardLayout>
  );
};

export default TaskPostingPage;
