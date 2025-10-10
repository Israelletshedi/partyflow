// Minimal Express server to serve the public folder and provide simple APIs
const express = require('express');
const path = require('path');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// mount APIs
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));
app.use('/api/tasks', require('./routes/tasks'));

// static files
app.use(express.static(path.join(__dirname, '..', 'public')));
app.get('/api/ping', (req, res) => res.json({pong:true}));

app.listen(PORT, ()=>console.log('Server running on http://localhost:'+PORT));