const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'testuser@test.com' && password === 'Password123') {
    res.json({ success: true, token: 'mock-token' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.post('/api/register', (req, res) => {
  const { username, password } = req.body;

  // Basic validation (optional)
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Missing fields' });
  }

  // Simulate successful registration
  console.log(`Registered user: ${username}`);
  return res.json({ success: true });
});

app.listen(3001, () => console.log('Backend running on http://localhost:3001'));
