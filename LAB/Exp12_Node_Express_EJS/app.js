const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// In-memory store for Lab Task 3
const students = [
  { id: 1, name: 'Aarav Sharma', branch: 'CSE', semester: 5 },
  { id: 2, name: 'Meera Nair', branch: 'IT', semester: 5 },
  { id: 3, name: 'Kabir Verma', branch: 'CSE', semester: 5 }
];

// Part A: Basic routes & response methods
app.get('/', (req, res) => {
  res.send('Welcome to Express Server! Visit /home, /users, /timetable, or /student-register.');
});

app.get('/text', (req, res) => {
  res.send('This is plain text response');
});

app.get('/html', (req, res) => {
  res.send('<h1>HTML Response</h1><p>This is HTML content</p>');
});

app.get('/json', (req, res) => {
  res.json({
    message: 'This is JSON response',
    status: 'success',
    data: { name: 'Prachi Menon', course: 'Backend Development' }
  });
});

app.get('/status', (req, res) => {
  res.status(201).json({ message: 'Created successfully' });
});

// Lab Task 1: Student info in text, HTML, and JSON
const myInfo = { name: 'Prachi Menon', rollNo: '590015329', branch: 'B.Tech CSE' };
app.get('/info/text', (req, res) => {
  res.type('text/plain').send(`Name: ${myInfo.name} | Roll No: ${myInfo.rollNo} | Branch: ${myInfo.branch}`);
});
app.get('/info/html', (req, res) => {
  res.send(`<h1>Student Details</h1><p><strong>Name:</strong> ${myInfo.name}</p><p><strong>Roll No:</strong> ${myInfo.rollNo}</p><p><strong>Branch:</strong> ${myInfo.branch}</p>`);
});
app.get('/info/json', (req, res) => {
  res.json(myInfo);
});

// Part B: Route parameters & query parameters
app.get('/user/:id', (req, res) => {
  res.json({ message: 'User details', userId: req.params.id });
});

app.get('/product/:category/:id', (req, res) => {
  const { category, id } = req.params;
  res.json({ category, productId: id });
});

app.get('/search', (req, res) => {
  const { q, page, limit } = req.query;
  res.json({
    searchQuery: q || '',
    page: Number(page) || 1,
    limit: Number(limit) || 10
  });
});

// Lab Task 2: Calculator API (add, subtract, multiply, divide, modulus, power)
app.get('/calculate', (req, res) => {
  const { num1, num2, operation } = req.query;
  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);

  if (Number.isNaN(n1) || Number.isNaN(n2)) {
    return res.status(400).json({ error: 'num1 and num2 must be valid numbers' });
  }

  const operations = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => (b !== 0 ? a / b : 'Error: Division by zero'),
    modulus: (a, b) => (b !== 0 ? a % b : 'Error: Division by zero'),
    power: (a, b) => Math.pow(a, b)
  };

  const fn = operations[operation];
  if (!fn) {
    return res.status(400).json({ error: 'Invalid operation. Use add, subtract, multiply, divide, modulus, or power.' });
  }

  return res.json({ num1: n1, num2: n2, operation, result: fn(n1, n2) });
});

// Part B: POST routes
app.post('/register', (req, res) => {
  const { username, email } = req.body;
  res.json({
    message: 'Registration successful',
    user: { username, email }
  });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'test@example.com' && password === 'password123') {
    return res.json({
      success: true,
      message: 'Login successful',
      token: 'sample-jwt-token'
    });
  }
  return res.status(401).json({
    success: false,
    message: 'Invalid credentials'
  });
});

// Lab Task 3: Student Management API
app.get('/students', (req, res) => {
  res.json({ students });
});

app.get('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  return res.json(student);
});

app.post('/students/add', (req, res) => {
  const { name, branch, semester } = req.body;
  if (!name || !branch) {
    return res.status(400).json({ error: 'name and branch are required' });
  }
  const nextId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
  const newStudent = { id: nextId, name, branch, semester: Number(semester) || 5 };
  students.push(newStudent);
  return res.status(201).json({ message: 'Student added', student: newStudent });
});

// Part C: EJS Templating routes
app.get('/home', (req, res) => {
  res.render('home', {
    title: 'Home Page',
    heading: 'Welcome to EJS Templating',
    message: 'EJS makes it easy to generate dynamic HTML on the server.'
  });
});

app.get('/users', (req, res) => {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
  ];
  res.render('users', { users });
});

app.get('/profile/:id', (req, res) => {
  const user = {
    id: req.params.id,
    name: 'John Doe',
    email: 'john@example.com',
    age: 25,
    city: 'New York'
  };
  res.render('profile', { user });
});

// Lab Task 4: Course Timetable (EJS)
app.get('/timetable', (req, res) => {
  const timetable = [
    { day: 'Monday', time: '09:00 - 10:00', subject: 'Backend Development', faculty: 'Dr. Prateek Raj Gautam' },
    { day: 'Tuesday', time: '10:00 - 12:00', subject: 'Backend Development Lab', faculty: 'Dr. Prateek Raj Gautam' },
    { day: 'Wednesday', time: '11:00 - 12:00', subject: 'FLAT', faculty: 'Prof. R. Sharma' },
    { day: 'Thursday', time: '02:00 - 03:00', subject: 'Research Methodology', faculty: 'Prof. S. Gupta' },
    { day: 'Friday', time: '09:00 - 10:00', subject: 'Database Management Systems', faculty: 'Prof. N. Verma' }
  ];
  res.render('timetable', { timetable });
});

// Lab Task 5: Student Registration Form & Result (EJS)
app.get('/student-register', (req, res) => {
  res.render('register');
});

app.post('/student-register', (req, res) => {
  const { name, email, course, semester } = req.body;
  res.render('register-result', {
    submission: { name, email, course, semester }
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
