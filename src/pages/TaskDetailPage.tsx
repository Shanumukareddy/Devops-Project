import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { CheckCircle, Circle, Calendar, AlertTriangle, Save } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { personalTasksAPI, tasksAPI } from '@/services/api';

const priorityConfig = {
  high:   { label: 'High',   class: 'bg-destructive/10 text-destructive border-destructive/20' },
  medium: { label: 'Medium', class: 'bg-warning/10 text-warning border-warning/20' },
  low:    { label: 'Low',    class: 'bg-success/10 text-success border-success/20' },
};

const TaskDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [task, setTask] = useState<any>(null);
  const [taskDescription, setTaskDescription] = useState('No description available.');
  const [noteDraft, setNoteDraft] = useState('');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    personalTasksAPI.getAll()
      .then(async (res) => {
        const found = res.data.find((t: any) => t.id === id);
        if (found) {
          setTask(found);
          setNoteDraft(found.notes || '');
          // Load description from teacher task if linked
          if (found.taskId) {
            try {
              const allTasks = await tasksAPI.getAll();
              const teacherTask = allTasks.data.find((t: any) => t.id === found.taskId);
              if (teacherTask) setTaskDescription(teacherTask.description);
            } catch {}
          }
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <BackButton />
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading task...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!task) {
    return (
      <DashboardLayout>
        <BackButton />
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Task not found.</p>
        </div>
      </DashboardLayout>
    );
  }

  const priority = priorityConfig[task.priority as keyof typeof priorityConfig] || priorityConfig.medium;
  const deadlineDate = new Date(task.deadline);
  const isOverdue = !task.completed && task.deadline && deadlineDate < new Date();

  const toggleComplete = async () => {
    try {
      const res = await personalTasksAPI.update(task.id, { completed: !task.completed });
      setTask(res.data);
    } catch (err) {
      console.error('Failed to toggle task:', err);
    }
  };

  const saveNotes = async () => {
    try {
      const res = await personalTasksAPI.update(task.id, { notes: noteDraft });
      setTask(res.data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Failed to save notes:', err);
    }
  };

  return (
    <DashboardLayout>
      <BackButton />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">{task.title}</h1>
        </div>

        {/* Status & Priority Row */}
        <div className="flex flex-wrap gap-3">
          <Badge className={task.completed ? 'bg-success/10 text-success border-success/20' : 'bg-warning/10 text-warning border-warning/20'}>
            {task.completed ? 'Completed' : 'Pending'}
          </Badge>
          <Badge className={priority.class}>{priority.label} Priority</Badge>
          {isOverdue && (
            <Badge className="bg-destructive/10 text-destructive border-destructive/20">
              <AlertTriangle className="w-3 h-3 mr-1" /> Overdue
            </Badge>
          )}
        </div>

        {/* Details Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Task Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">{taskDescription}</p>
            {task.deadline && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-primary" />
                <span className={isOverdue ? 'text-destructive font-medium' : 'text-foreground'}>
                  Deadline: {deadlineDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Mark Complete */}
        <Card>
          <CardContent className="pt-6">
            <Button onClick={toggleComplete} variant={task.completed ? 'outline' : 'default'} className="w-full gap-2">
              {task.completed ? <CheckCircle className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              {task.completed ? 'Mark as Pending' : 'Mark as Completed'}
            </Button>
          </CardContent>
        </Card>

        {/* Private Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Private Notes</CardTitle>
            <p className="text-xs text-muted-foreground">Only you can see these notes.</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Add your private notes here..."
              rows={4}
            />
            <div className="flex items-center gap-3">
              <Button onClick={saveNotes} size="sm" className="gap-1.5">
                <Save className="w-3.5 h-3.5" /> Save Notes
              </Button>
              {saved && <span className="text-xs text-success">Saved ✓</span>}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
};

export default TaskDetailPage;
