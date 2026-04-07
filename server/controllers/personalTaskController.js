const PersonalTask = require('../models/PersonalTask');
const Task = require('../models/Task');

// @desc  Get student's personal tasks (STUDENT ONLY - strictly enforced)
// @route GET /api/personal-tasks
const getPersonalTasks = async (req, res) => {
  try {
    // Double-guard: this route is also protected at middleware level
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Teachers cannot access personal tasks' });
    }

    const tasks = await PersonalTask.find({ student: req.user._id }).sort({ createdAt: -1 });

    // If no personal tasks exist yet, auto-seed from teacher tasks
    if (tasks.length === 0) {
      const teacherTasks = await Task.find({}).sort({ createdAt: -1 });
      if (teacherTasks.length > 0) {
        const personalSeeds = teacherTasks.map((t) => ({
          taskRef: t._id,
          student: req.user._id,
          title: t.title,
          deadline: t.deadline,
          priority: t.priority,
          completed: false,
          notes: '',
        }));
        const created = await PersonalTask.insertMany(personalSeeds);
        return res.json(created.map(formatPersonalTask));
      }
    }

    res.json(tasks.map(formatPersonalTask));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Create a personal task (STUDENT ONLY)
// @route POST /api/personal-tasks
const createPersonalTask = async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Teachers cannot create personal tasks' });
    }

    const { title, deadline, priority, notes, taskRef } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const task = await PersonalTask.create({
      student: req.user._id,
      taskRef: taskRef || null,
      title,
      deadline: deadline || '',
      priority: priority || 'medium',
      notes: notes || '',
      completed: false,
    });

    res.status(201).json(formatPersonalTask(task));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Update personal task (STUDENT ONLY - own tasks only)
// @route PUT /api/personal-tasks/:id
const updatePersonalTask = async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Teachers cannot modify personal tasks' });
    }

    const task = await PersonalTask.findOne({ _id: req.params.id, student: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found or access denied' });

    const { completed, notes, title, deadline, priority } = req.body;
    if (completed !== undefined) task.completed = completed;
    if (notes !== undefined) task.notes = notes;
    if (title !== undefined) task.title = title;
    if (deadline !== undefined) task.deadline = deadline;
    if (priority !== undefined) task.priority = priority;

    await task.save();
    res.json(formatPersonalTask(task));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Delete personal task (STUDENT ONLY - own tasks only)
// @route DELETE /api/personal-tasks/:id
const deletePersonalTask = async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Teachers cannot delete personal tasks' });
    }

    const task = await PersonalTask.findOneAndDelete({ _id: req.params.id, student: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found or access denied' });

    res.json({ message: 'Task deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const formatPersonalTask = (task) => ({
  id: task._id,
  taskId: task.taskRef || null,
  title: task.title,
  completed: task.completed,
  notes: task.notes,
  deadline: task.deadline,
  priority: task.priority,
});

module.exports = { getPersonalTasks, createPersonalTask, updatePersonalTask, deletePersonalTask };
