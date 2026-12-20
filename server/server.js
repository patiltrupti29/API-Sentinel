
require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const { startMonitoringScheduler } = require("./services/monitoringScheduler");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  // Start automatic API monitoring
  startMonitoringScheduler();

  app.listen(PORT, () => {
    console.log(`API Sentinel server running on port ${PORT}`);
  });
};

startServer();
