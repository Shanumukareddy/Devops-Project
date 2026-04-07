const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const jwt = require('jsonwebtoken');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'edupulse_jwt_secret', { expiresIn: '7d' });

const defaultPerformance = [
  { subject: 'Math', score: 85 },
  { subject: 'Science', score: 92 },
  { subject: 'English', score: 78 },
  { subject: 'History', score: 88 },
  { subject: 'Art', score: 95 },
  { subject: 'PE', score: 90 },
];

const defaultAttendance = [
  { month: 'Sep', rate: 95 }, { month: 'Oct', rate: 92 }, { month: 'Nov', rate: 88 },
  { month: 'Dec', rate: 90 }, { month: 'Jan', rate: 93 }, { month: 'Feb', rate: 91 }, { month: 'Mar', rate: 94 },
];

const defaultMonthlyBreakdown = [
  { month: 'Sep', present: 20, absent: 1, total: 21 },
  { month: 'Oct', present: 21, absent: 2, total: 23 },
  { month: 'Nov', present: 18, absent: 3, total: 21 },
  { month: 'Dec', present: 16, absent: 2, total: 18 },
  { month: 'Jan', present: 20, absent: 1, total: 21 },
  { month: 'Feb', present: 19, absent: 2, total: 21 },
  { month: 'Mar', present: 20, absent: 1, total: 21 },
];

const defaultGradeHistory = [
  { semester: 'Fall 2024', gpa: 3.5 },
  { semester: 'Spring 2025', gpa: 3.6 },
  { semester: 'Fall 2025', gpa: 3.7 },
  { semester: 'Spring 2026', gpa: 3.8 },
];

// @desc  Register user
// @route POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, role, class: studentClass } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const user = await User.create({ name, email, password, role });

    // If student, create a default profile
    if (role === 'student') {
      await StudentProfile.create({
        user: user._id,
        class: studentClass || '10A',
        grade: 'A',
        gpa: 3.8,
        attendance: 94,
        daysPresent: 134,
        daysAbsent: 12,
        classRank: 4,
        performanceData: defaultPerformance,
        attendanceData: defaultAttendance,
        monthlyBreakdown: defaultMonthlyBreakdown,
        gradeHistory: defaultGradeHistory,
      });
    }

    res.status(201).json({
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Login user
// @route POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Get current user
// @route GET /api/auth/me
const getMe = async (req, res) => {
  const user = req.user;
  res.json({ id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar });
};

module.exports = { register, login, getMe };
