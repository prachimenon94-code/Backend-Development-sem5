const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_URL = process.env.MONGODB_URI || 'mongodb://localhost:27017/userdb';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Step 1: Connect to MongoDB
mongoose
  .connect(DB_URL)
  .then(() => console.log('Connected to MongoDB successfully'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// Step 2: Define the User Schema
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Step 3: Create the Model
const User = mongoose.model('User', userSchema);

// Step 4: Routes
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>User Management System — Exp 13A</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
        .container { background: #f5f5f5; padding: 20px; margin: 20px 0; border-radius: 8px; }
        h2 { color: #333; }
        input { width: 100%; padding: 10px; margin: 5px 0; box-sizing: border-box; }
        button { background: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; margin: 5px 0; }
        button:hover { background: #0056b3; }
      </style>
    </head>
    <body>
      <h1>User Management System (Express + Mongoose)</h1>

      <div class="container">
        <h2>Register New User</h2>
        <form action="/signup" method="POST">
          <input type="text" name="username" placeholder="Username" required>
          <input type="email" name="email" placeholder="Email" required>
          <input type="password" name="password" placeholder="Password" required>
          <button type="submit">Sign Up</button>
        </form>
      </div>

      <div class="container">
        <h2>Login</h2>
        <form action="/login" method="POST">
          <input type="text" name="username" placeholder="Username" required>
          <input type="password" name="password" placeholder="Password" required>
          <button type="submit">Login</button>
        </form>
      </div>

      <div class="container">
        <h2>View All Users</h2>
        <form action="/users" method="GET">
          <button type="submit">Show All Registered Users</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

app.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const newUser = new User({ username, email, password });
    await newUser.save();

    res.send(`
      <h2 style="color:green;">User registered successfully!</h2>
      <p>Username: ${escapeHtml(username)}</p>
      <p>Email: ${escapeHtml(email)}</p>
      <a href="/">Go back to home</a>
    `);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).send(`
        <h2 style="color:red;">Error: Username or email already exists</h2>
        <a href="/">Go back and try again</a>
      `);
    }
    return res.status(500).send(`
      <h2 style="color:red;">Error: ${escapeHtml(error.message)}</h2>
      <a href="/">Go back and try again</a>
    `);
  }
});

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).send(`
        <h2 style="color:red;">User not found</h2>
        <a href="/">Go back and try again</a>
      `);
    }

    if (user.password !== password) {
      return res.status(401).send(`
        <h2 style="color:red;">Incorrect password</h2>
        <a href="/">Go back and try again</a>
      `);
    }

    return res.send(`
      <h2 style="color:green;">Login successful!</h2>
      <p>Welcome back, ${escapeHtml(user.username)}!</p>
      <p>Email: ${escapeHtml(user.email)}</p>
      <p>Account created: ${escapeHtml(user.createdAt.toDateString())}</p>
      <a href="/">Go back to home</a>
    `);
  } catch (error) {
    return res.status(500).send(`
      <h2 style="color:red;">Error: ${escapeHtml(error.message)}</h2>
      <a href="/">Go back and try again</a>
    `);
  }
});

app.get('/users', async (req, res) => {
  try {
    const allUsers = await User.find();
    if (allUsers.length === 0) {
      return res.send('<h2>No users registered yet</h2><a href="/">Go back to home</a>');
    }

    const items = allUsers
      .map(
        (user) => `
          <li>
            <strong>Username:</strong> ${escapeHtml(user.username)} |
            <strong>Email:</strong> ${escapeHtml(user.email)} |
            <strong>Joined:</strong> ${escapeHtml(user.createdAt.toDateString())}
          </li>`
      )
      .join('');

    return res.send(`<h2>Registered Users</h2><ul>${items}</ul><a href="/">Go back to home</a>`);
  } catch (error) {
    return res.status(500).send(`
      <h2 style="color:red;">Error: ${escapeHtml(error.message)}</h2>
      <a href="/">Go back and try again</a>
    `);
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = { app, User };
