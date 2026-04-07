const User = require('../models/User');
const Task = require('../models/Task');
const StudentProfile = require('../models/StudentProfile');
const PersonalTask = require('../models/PersonalTask');

// @desc  Teacher dashboard stats
// @route GET /api/dashboard/teacher
const getTeacherDashboard = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalTeachers = await User.countDocuments({ role: 'teacher' });
    const totalTasks = await Task.countDocuments({ createdBy: req.user._id });

    // Average performance across all student profiles
    const profiles = await StudentProfile.find({});
    const avgGPA = profiles.length
      ? (profiles.reduce((sum, p) => sum + (p.gpa || 0), 0) / profiles.length).toFixed(1)
      : 0;

    // Recent activity: last 5 tasks
    const recentTasks = await Task.find({ createdBy: req.user._id }).sort({ createdAt: -1 }).limit(5);
    const activities = recentTasks.map((t) => ({
      id: t._id,
      text: `New assignment posted: ${t.title}`,
      time: timeAgo(t.createdAt),
      type: 'task',
    }));

    // Performance aggregated
    const perfAgg = {};
    profiles.forEach((p) => {
      p.performanceData.forEach(({ subject, score }) => {
        if (!perfAgg[subject]) perfAgg[subject] = { total: 0, count: 0 };
        perfAgg[subject].total += score;
        perfAgg[subject].count += 1;
      });
    });
    const performanceData = Object.entries(perfAgg).map(([subject, { total, count }]) => ({
      subject,
      score: Math.round(total / count),
    }));

    // Attendance aggregated
    const attendanceAgg = {};
    profiles.forEach((p) => {
      p.attendanceData.forEach(({ month, rate }) => {
        if (!attendanceAgg[month]) attendanceAgg[month] = { total: 0, count: 0 };
        attendanceAgg[month].total += rate;
        attendanceAgg[month].count += 1;
      });
    });
    const attendanceData = Object.entries(attendanceAgg).map(([month, { total, count }]) => ({
      month,
      rate: Math.round(total / count),
    }));

    res.json({
      stats: { totalStudents, totalTeachers, totalTasks, avgPerformance: `${Math.round(avgGPA * 25)}%` },
      performanceData: performanceData.length ? performanceData : getDefaultPerf(),
      attendanceData: attendanceData.length ? attendanceData : getDefaultAttendance(),
      activities,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Student dashboard stats
// @route GET /api/dashboard/student
const getStudentDashboard = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });
    const personalTasks = await PersonalTask.find({ student: req.user._id });

    const completed = personalTasks.filter((t) => t.completed).length;
    const pending = personalTasks.filter((t) => !t.completed).length;

    // Upcoming deadlines from personal tasks
    const now = new Date();
    const upcoming = personalTasks
      .filter((t) => !t.completed && new Date(t.deadline) > now)
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
      .slice(0, 4)
      .map((t) => ({
        title: t.title,
        date: new Date(t.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        priority: t.priority,
      }));

    res.json({
      stats: {
        tasksCompleted: completed,
        pendingTasks: pending,
        attendance: profile ? `${profile.attendance}%` : '0%',
        grade: profile?.grade || 'N/A',
        gpa: profile?.gpa || 0,
      },
      performanceData: profile?.performanceData || getDefaultPerf(),
      attendanceData: profile?.attendanceData || getDefaultAttendance(),
      upcomingDeadlines: upcoming,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

function getDefaultPerf() {
  return [
    { subject: 'Math', score: 85 }, { subject: 'Science', score: 92 },
    { subject: 'English', score: 78 }, { subject: 'History', score: 88 },
    { subject: 'Art', score: 95 }, { subject: 'PE', score: 90 },
  ];
}

function getDefaultAttendance() {
  return [
    { month: 'Sep', rate: 95 }, { month: 'Oct', rate: 92 }, { month: 'Nov', rate: 88 },
    { month: 'Dec', rate: 90 }, { month: 'Jan', rate: 93 }, { month: 'Feb', rate: 91 }, { month: 'Mar', rate: 94 },
  ];
}

module.exports = { getTeacherDashboard, getStudentDashboard };
