const express = require('express');
const router = express.Router();
const {
  getPersonalTasks,
  createPersonalTask,
  updatePersonalTask,
  deletePersonalTask,
} = require('../controllers/personalTaskController');
const { protect, studentOnly } = require('../middleware/auth');

// ALL personal-task routes are locked to students only at the middleware level
// Teachers receive 403 even before reaching the controller
router.use(protect, studentOnly);

router.get('/', getPersonalTasks);
router.post('/', createPersonalTask);
router.put('/:id', updatePersonalTask);
router.delete('/:id', deletePersonalTask);

module.exports = router;
