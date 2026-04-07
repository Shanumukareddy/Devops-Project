import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Circle, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalTasksAPI } from '@/services/api';

const priorityColors = {
  high: 'bg-destructive/10 text-destructive',
  medium: 'bg-warning/10 text-warning',
  low: 'bg-success/10 text-success',
};

const MyTasksPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const filterParam = searchParams.get('filter');

  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [noteInput, setNoteInput] = useState<Record<string, string>>({});
  const [savingNote, setSavingNote] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState(filterParam === 'pending' ? 'pending' : 'all');
  const [priority, setPriority] = useState('all');
  const [deadline, setDeadline] = useState('all');

  const hasActiveFilters = search !== '' || status !== 'all' || priority !== 'all' || deadline !== 'all';
  const clearFilters = () => { setSearch(''); setStatus('all'); setPriority('all'); setDeadline('all'); };

  useEffect(() => {
    personalTasksAPI.getAll()
      .then((res) => setTasks(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredTasks = useMemo(() => {
    const now = new Date();
    return tasks.filter((t) => {
      if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (status === 'completed' && !t.completed) return false;
      if (status === 'pending' && t.completed) return false;
      if (priority !== 'all' && t.priority !== priority) return false;
      if (deadline === 'upcoming' && new Date(t.deadline) <= now) return false;
      if (deadline === 'overdue' && (t.completed || new Date(t.deadline) > now)) return false;
      return true;
    });
  }, [tasks, search, status, priority, deadline]);

  const toggleComplete = async (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    try {
      const res = await personalTasksAPI.update(id, { completed: !task.completed });
      setTasks(tasks.map((t) => t.id === id ? res.data : t));
    } catch (err) {
      console.error('Failed to update task:', err);
    }
  };

  const updateNote = async (id: string, note: string) => {
    setSavingNote(id);
    try {
      const res = await personalTasksAPI.update(id, { notes: note });
      setTasks(tasks.map((t) => t.id === id ? res.data : t));
      setNoteInput({ ...noteInput, [id]: '' });
    } catch (err) {
      console.error('Failed to save note:', err);
    } finally {
      setSavingNote(null);
    }
  };

  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <DashboardLayout>
      <BackButton />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">My Tasks</h1>
        <p className="text-muted-foreground text-sm mt-1">Your private task workspace</p>
      </div>

      <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 mb-6 flex items-start gap-2">
        <Lock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
        <p className="text-xs text-primary">This is your private workspace. Teachers cannot see your task progress, completion status, or personal notes.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-card rounded-xl border border-border shadow-card p-4 text-center">
          <p className="text-2xl font-bold text-success">{completed}</p>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
        <div className="bg-card rounded-xl border border-border shadow-card p-4 text-center">
          <p className="text-2xl font-bold text-warning">{pending}</p>
          <p className="text-xs text-muted-foreground">Pending</p>
        </div>
      </div>

      <TaskFilters
        search={search} onSearchChange={setSearch}
        status={status} onStatusChange={setStatus}
        priority={priority} onPriorityChange={setPriority}
        deadline={deadline} onDeadlineChange={setDeadline}
        onClear={clearFilters} hasActiveFilters={hasActiveFilters}
      />

      <DashboardCard title={`Assigned Tasks (${filteredTasks.length})`}>
        {loading ? (
          <p className="text-sm text-muted-foreground text-center py-8">Loading tasks...</p>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {filteredTasks.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No tasks match your filters.</p>
              ) : filteredTasks.map((task) => (
                <motion.div
                  key={task.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className={`p-4 rounded-lg border transition-colors ${task.completed ? 'border-success/30 bg-success/5' : 'border-border/50 hover:border-border'}`}
                >
                  <div className="flex items-start gap-3 cursor-pointer" onClick={() => navigate(`/task/${task.id}`)}>
                    <button onClick={(e) => { e.stopPropagation(); toggleComplete(task.id); }} className="mt-0.5 shrink-0">
                      {task.completed ? <CheckCircle className="w-5 h-5 text-success" /> : <Circle className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>{task.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${priorityColors[task.priority as keyof typeof priorityColors]}`}>{task.priority}</span>
                        <span className="text-xs text-muted-foreground">Due: {task.deadline}</span>
                      </div>
                      {task.notes && (
                        <p className="text-xs text-muted-foreground mt-2 bg-secondary/50 px-3 py-2 rounded-md">📝 {task.notes}</p>
                      )}
                      <div className="flex gap-2 mt-2" onClick={(e) => e.stopPropagation()}>
                        <input
                          value={noteInput[task.id] || ''}
                          onChange={(e) => setNoteInput({ ...noteInput, [task.id]: e.target.value })}
                          placeholder="Add a private note..."
                          className="flex-1 px-3 py-1.5 rounded-md bg-secondary text-xs text-foreground border-none outline-none focus:ring-1 focus:ring-primary/30"
                        />
                        {noteInput[task.id] && (
                          <button
                            onClick={() => updateNote(task.id, noteInput[task.id])}
                            disabled={savingNote === task.id}
                            className="px-3 py-1.5 rounded-md bg-primary text-xs font-medium text-primary-foreground disabled:opacity-60"
                          >
                            {savingNote === task.id ? '...' : 'Save'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </DashboardCard>
    </DashboardLayout>
  );
};

export default MyTasksPage;
