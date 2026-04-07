const Task = require('../models/Task');
const PersonalTask = require('../models/PersonalTask');
const StudentProfile = require('../models/StudentProfile');

// @desc  Create a task (teacher only)
// @route POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, deadline, priority, assignedTo } = req.body;
    if (!title || !description || !deadline) {
      return res.status(400).json({ message: 'Title, description, and deadline are required' });
    }

    const task = await Task.create({
      title,
      description,
      deadline,
      priority: priority || 'medium',
      assignedTo: assignedTo || 'all',
      createdBy: req.user._id,
      createdByName: req.user.name,
    });

    res.status(201).json(formatTask(task));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Get all tasks
//   - Teacher: all tasks they created
//   - Student: tasks assigned to them or 'all' (based on their class)
// @route GET /api/tasks
const getTasks = async (req, res) => {
  try {
    let tasks;

    if (req.user.role === 'teacher') {
      tasks = await Task.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    } else {
      // Student: get their class first
      const profile = await StudentProfile.findOne({ user: req.user._id });
      const studentClass = profile?.class || '';

      tasks = await Task.find({
        $or: [{ assignedTo: 'all' }, { assignedTo: studentClass }],
      }).sort({ createdAt: -1 });
    }

    res.json(tasks.map(formatTask));
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const formatTask = (task) => ({
  id: task._id,
  title: task.title,
  description: task.description,
  deadline: task.deadline,
  priority: task.priority,
  assignedTo: task.assignedTo,
  createdBy: task.createdByName || 'Teacher',
  createdAt: task.createdAt?.toISOString().split('T')[0],
});

module.exports = { createTask, getTasks };
