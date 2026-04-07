const mongoose = require('mongoose');

const personalTaskSchema = new mongoose.Schema({
  // ref to the original teacher task (if applicable)
  taskRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', default: null },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  deadline: { type: String },
  priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
  completed: { type: Boolean, default: false },
  notes: { type: String, default: '' },
}, { timestamps: true });

// Ensure students can only access their OWN documents
personalTaskSchema.index({ student: 1 });

module.exports = mongoose.model('PersonalTask', personalTaskSchema);
