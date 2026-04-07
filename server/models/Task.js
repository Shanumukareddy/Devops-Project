const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  deadline: { type: String, required: true },
  priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
  assignedTo: { type: String, default: 'all' }, // 'all', '10A', '10B', etc.
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdByName: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
