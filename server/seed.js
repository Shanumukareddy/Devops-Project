const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const StudentProfile = require('./models/StudentProfile');
const Task = require('./models/Task');
const PersonalTask = require('./models/PersonalTask');

dotenv.config();

const defaultPerformance = [
  { subject: 'Math', score: 85 }, { subject: 'Science', score: 92 },
  { subject: 'English', score: 78 }, { subject: 'History', score: 88 },
  { subject: 'Art', score: 95 }, { subject: 'PE', score: 90 },
];
const defaultAttendance = [
  { month: 'Sep', rate: 95 }, { month: 'Oct', rate: 92 }, { month: 'Nov', rate: 88 },
  { month: 'Dec', rate: 90 }, { month: 'Jan', rate: 93 }, { month: 'Feb', rate: 91 }, { month: 'Mar', rate: 94 },
];
const defaultMonthly = [
  { month: 'Sep', present: 20, absent: 1, total: 21 }, { month: 'Oct', present: 21, absent: 2, total: 23 },
  { month: 'Nov', present: 18, absent: 3, total: 21 }, { month: 'Dec', present: 16, absent: 2, total: 18 },
  { month: 'Jan', present: 20, absent: 1, total: 21 }, { month: 'Feb', present: 19, absent: 2, total: 21 },
  { month: 'Mar', present: 20, absent: 1, total: 21 },
];
const defaultGradeHistory = [
  { semester: 'Fall 2024', gpa: 3.5 }, { semester: 'Spring 2025', gpa: 3.6 },
  { semester: 'Fall 2025', gpa: 3.7 }, { semester: 'Spring 2026', gpa: 3.8 },
];

const students = [
  { name: 'Alex Johnson',    email: 'student@school.com',  password: 'password123', class: '10A', grade: 'A',  gpa: 3.8,  attendance: 94, daysPresent: 134, daysAbsent: 12, classRank: 4  },
  { name: 'Maria Garcia',    email: 'maria@school.com',    password: 'password123', class: '10A', grade: 'A+', gpa: 3.95, attendance: 98, daysPresent: 140, daysAbsent: 5,  classRank: 1  },
  { name: 'James Wilson',    email: 'james@school.com',    password: 'password123', class: '10B', grade: 'B+', gpa: 3.4,  attendance: 87, daysPresent: 123, daysAbsent: 22, classRank: 12 },
  { name: 'Emma Brown',      email: 'emma@school.com',     password: 'password123', class: '10A', grade: 'A',  gpa: 3.7,  attendance: 92, daysPresent: 130, daysAbsent: 15, classRank: 6  },
  { name: 'Liam Davis',      email: 'liam@school.com',     password: 'password123', class: '10B', grade: 'B',  gpa: 3.0,  attendance: 80, daysPresent: 112, daysAbsent: 33, classRank: 20 },
  { name: 'Sophia Martinez', email: 'sophia@school.com',   password: 'password123', class: '10C', grade: 'A+', gpa: 3.9,  attendance: 96, daysPresent: 137, daysAbsent: 8,  classRank: 2  },
  { name: 'Noah Anderson',   email: 'noah@school.com',     password: 'password123', class: '10C', grade: 'B+', gpa: 3.5,  attendance: 89, daysPresent: 126, daysAbsent: 19, classRank: 10 },
  { name: 'Olivia Taylor',   email: 'olivia@school.com',   password: 'password123', class: '10A', grade: 'A',  gpa: 3.75, attendance: 91, daysPresent: 129, daysAbsent: 16, classRank: 5  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edupulse');
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany({});
  await StudentProfile.deleteMany({});
  await Task.deleteMany({});
  await PersonalTask.deleteMany({});
  console.log('Cleared existing data');

  // Create teacher
  const teacher = await User.create({
    name: 'Dr. Sarah Mitchell',
    email: 'teacher@school.com',
    password: 'password123',
    role: 'teacher',
  });
  console.log('Created teacher:', teacher.email);

  // Create students + profiles
  const createdStudents = [];
  for (const s of students) {
    const user = await User.create({ name: s.name, email: s.email, password: s.password, role: 'student' });
    await StudentProfile.create({
      user: user._id,
      class: s.class, grade: s.grade, gpa: s.gpa,
      attendance: s.attendance, daysPresent: s.daysPresent, daysAbsent: s.daysAbsent, classRank: s.classRank,
      performanceData: defaultPerformance,
      attendanceData: defaultAttendance,
      monthlyBreakdown: defaultMonthly,
      gradeHistory: defaultGradeHistory,
    });
    createdStudents.push(user);
    console.log('Created student:', user.email);
  }

  // Create tasks
  const taskDefs = [
    { title: 'Math Assignment - Chapter 5', description: 'Complete exercises 1-20 from Chapter 5. Show all working.', deadline: '2026-04-25', priority: 'high', assignedTo: 'all' },
    { title: 'Science Lab Report', description: 'Write a detailed lab report on the photosynthesis experiment.', deadline: '2026-04-30', priority: 'medium', assignedTo: 'all' },
    { title: 'English Essay', description: 'Write a 500-word essay on "The Impact of Technology" with proper citations.', deadline: '2026-04-28', priority: 'high', assignedTo: '10A' },
    { title: 'History Presentation', description: 'Prepare a 10-minute presentation on World War II. Include visuals.', deadline: '2026-05-05', priority: 'low', assignedTo: 'all' },
  ];

  const createdTasks = [];
  for (const t of taskDefs) {
    const task = await Task.create({ ...t, createdBy: teacher._id, createdByName: teacher.name });
    createdTasks.push(task);
    console.log('Created task:', task.title);
  }

  // Create personal tasks for first student (Alex Johnson) linked to teacher tasks
  const alexUser = createdStudents[0];
  const personalTaskDefs = [
    { taskRef: createdTasks[0]._id, title: createdTasks[0].title, deadline: createdTasks[0].deadline, priority: 'high',   completed: false, notes: 'Need to review Chapter 4 formulas first' },
    { taskRef: createdTasks[1]._id, title: createdTasks[1].title, deadline: createdTasks[1].deadline, priority: 'medium', completed: true,  notes: 'Submitted on April 20' },
    { taskRef: createdTasks[2]._id, title: createdTasks[2].title, deadline: createdTasks[2].deadline, priority: 'high',   completed: false, notes: '' },
    { taskRef: createdTasks[3]._id, title: createdTasks[3].title, deadline: createdTasks[3].deadline, priority: 'low',    completed: false, notes: 'Group project with Emma' },
  ];
  for (const pt of personalTaskDefs) {
    await PersonalTask.create({ ...pt, student: alexUser._id });
  }
  console.log('Created personal tasks for Alex Johnson');

  console.log('\n✅ Seed complete!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Teacher login:  teacher@school.com / password123');
  console.log('Student login:  student@school.com / password123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  process.exit(0);
}

seed().catch((err) => { console.error(err); process.exit(1); });
