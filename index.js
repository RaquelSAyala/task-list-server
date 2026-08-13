const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

const tasks = [
  {
    id: 1,
    isCompleted: false,
    description: 'Walk the dog'
  },
  {
    id: 2,
    isCompleted: true,
    description: 'Buy groceries'
  }
];

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

const server = app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

module.exports = server;
