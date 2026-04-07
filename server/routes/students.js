const express = require('express');
const router = express.Router();
const { getStudents, getStudentById, getMyProfile } = require('../controllers/studentController');
const { protect, teacherOnly, studentOnly } = require('../middleware/auth');

// Student's own profile
router.get('/me/profile', protect, studentOnly, getMyProfile);

// Teacher-only routes
router.get('/', protect, teacherOnly, getStudents);
router.get('/:id', protect, teacherOnly, getStudentById);

module.exports = router;
