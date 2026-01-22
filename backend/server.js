const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// sample data
const users = [
  { id: 1, name: 'Alice', email: 'alice@test.com' },
  { id: 2, name: 'Bob', email: 'bob@test.com' }
];

// GET API
app.get('/api/users', (req, res) => {
  res.json(users);
});

// POST API
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (email && password) {
    return res.json({
      message: 'Login successful',
      token: 'fake-jwt-token'
    });
  }

  res.status(400).json({ message: 'Invalid credentials' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
