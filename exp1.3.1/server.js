require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const authenticateToken = require('./middleware/auth');
const cookieParser = require('cookie-parser');

connectDB();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRoutes);

app.get('/api/profile', authenticateToken, (req, res) => {
  res.json({ message: `Welcome ${req.user.username}`, user: req.user });
});

app.listen(5000, () => console.log('Server running on port 5000'));