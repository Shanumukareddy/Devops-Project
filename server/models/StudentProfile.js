const mongoose = require('mongoose');

const performanceSchema = new mongoose.Schema({
  subject: String,
  score: Number,
}, { _id: false });

const attendanceSchema = new mongoose.Schema({
  month: String,
  rate: Number,
}, { _id: false });

const monthlyBreakdownSchema = new mongoose.Schema({
  month: String,
  present: Number,
  absent: Number,
  total: Number,
}, { _id: false });

const gradeHistorySchema = new mongoose.Schema({
  semester: String,
  gpa: Number,
}, { _id: false });

const studentProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  class: { type: String, default: '' },
  grade: { type: String, default: 'N/A' },
  gpa: { type: Number, default: 0 },
  attendance: { type: Number, default: 0 },
  daysPresent: { type: Number, default: 0 },
  daysAbsent: { type: Number, default: 0 },
  classRank: { type: Number, default: 0 },
  performanceData: { type: [performanceSchema], default: [] },
  attendanceData: { type: [attendanceSchema], default: [] },
  monthlyBreakdown: { type: [monthlyBreakdownSchema], default: [] },
  gradeHistory: { type: [gradeHistorySchema], default: [] },
}, { timestamps: true });

module.exports = mongoose.model('StudentProfile', studentProfileSchema);
