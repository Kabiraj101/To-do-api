const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json({ limit: '10kb' })); // parse JSON bodies safely

app.get('/', (req, res) => res.json({ message: 'To-Do API is running', tasks: '/api/tasks' }));
app.use('/api/tasks', taskRoutes);

app.use(notFoundHandler); // unknown routes -> 404
app.use(errorHandler);    // must be last: catches every error -> clean JSON

module.exports = app;
