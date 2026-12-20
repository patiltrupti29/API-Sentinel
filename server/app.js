
const express = require("express");
const cors = require("cors");

const monitoredAPIRoutes = require("./routes/monitoredAPIRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API Sentinel backend is running!",
    timestamp: new Date(),
  });
});

// Monitored API routes
app.use("/api/monitored-apis", monitoredAPIRoutes);

module.exports = app;
