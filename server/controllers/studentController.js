const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');

// @desc  Get all students (teacher only)
// @route GET /api/students
const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    const profiles = await StudentProfile.find({
      user: { $in: students.map((s) => s._id) },
    });

    const profileMap = {};
    profiles.forEach((p) => { profileMap[p.user.toString()] = p; });

    const result = students.map((s) => {
      const profile = profileMap[s._id.toString()] || {};
      return {
        id: s._id,
        name: s.name,
        email: s.email,
        avatar: s.avatar || '',
        class: profile.class || 'N/A',
        grade: profile.grade || 'N/A',
        attendance: profile.attendance || 0,
        gpa: profile.gpa || 0,
      };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Get single student (teacher only)
// @route GET /api/students/:id
const getStudentById = async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password');
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    const profile = await StudentProfile.findOne({ user: student._id });

    res.json({
      id: student._id,
      name: student.name,
      email: student.email,
      avatar: student.avatar || '',
      class: profile?.class || 'N/A',
      grade: profile?.grade || 'N/A',
      attendance: profile?.attendance || 0,
      gpa: profile?.gpa || 0,
      // Academic data only - NO personal task data ever sent to teachers
      performanceData: profile?.performanceData || [],
      attendanceData: profile?.attendanceData || [],
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// @desc  Get own student profile (student only)
// @route GET /api/students/me/profile
const getMyProfile = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    res.json({
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      class: profile.class,
      grade: profile.grade,
      gpa: profile.gpa,
      attendance: profile.attendance,
      daysPresent: profile.daysPresent,
      daysAbsent: profile.daysAbsent,
      classRank: profile.classRank,
      performanceData: profile.performanceData,
      attendanceData: profile.attendanceData,
      monthlyBreakdown: profile.monthlyBreakdown,
      gradeHistory: profile.gradeHistory,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getStudents, getStudentById, getMyProfile };
