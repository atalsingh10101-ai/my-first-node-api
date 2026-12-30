require("dotenv").config();

const express = require("express");
const connectDB = require("./db");
const User = require("./models/User");
const logger = require("./utils/logger");

const app = express();

app.use(express.json());

app.get('/api/test-error', (req, res) => {
  try {
    throw new Error('Testing Datadog error logging');
  } catch (error) {
    logger.error(
      { err: error },
      'Test API failed'
    );

    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.get('/api/test-logs', (req, res) => {
  logger.info('Test info log');
  logger.debug('Test debug log');
  logger.warn('Test warning log');

  res.json({
    success: true,
    message: 'Pino logging is working'
  });
});

// Health API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "API is running",
  });
});

// Create user
app.post("/api/users", async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// Get all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    logger.info("Get user API called");

    res.json({
      success: true,
      data: users,
      message: "art-test",
    });
  } catch (error) {
    logger.error(
      {
        err: error,
      },
      "get user API failed",
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Start server only after database connection
const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectDB();

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Application startup failed:", error);
  process.exit(1);
});
