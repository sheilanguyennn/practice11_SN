
const express = require('express');
const app = express();

// Middleware to read JSON data
app.use(express.json());

// GET endpoint from Practice 9
app.get('/api/message', (req, res) => {
  res.json({
    message: 'Hello from your first Express API!'
  });
});

// POST endpoint for Practice 10
app.post('/api/notes', (req, res) => {
  const { name, note } = req.body;

  // Check if both fields are provided
  if (!name || !note) {
    return res.status(400).json({
      error: 'Both name and note are required.'
    });
  }

  // Send a confirmation message
  res.status(201).json({
    message: 'Note received!',
    data: { name, note }
  });
});

// Start the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});