
const express = require("express");

const app = express();

app.use(express.json());

// Health API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "My Node.js API is running! 123"
  });
});

// Hello API
app.get("/api/hello", (req, res) => {
  res.json({
    success: true,
    message: "Hello from my first deployed API!"
  });
});

// POST API
app.post("/api/user", (req, res) => {
  const { name } = req.body;

  res.json({
    success: true,
    message: `Hello ${name}!`
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
