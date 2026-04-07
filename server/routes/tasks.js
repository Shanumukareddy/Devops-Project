const express = require('express');
const router = express.Router();
const { createTask, getTasks } = require('../controllers/taskController');
const { protect, teacherOnly } = require('../middleware/auth');

router.get('/', protect, getTasks);
router.post('/', protect, teacherOnly, createTask);

module.exports = router;
