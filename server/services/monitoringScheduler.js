
const cron = require("node-cron");
const MonitoredAPI = require("../models/MonitoredAPI");
const { checkAPIHealth } = require("./monitoringService");

const startMonitoringScheduler = () => {
  console.log("API monitoring scheduler started!");

  // Run the scheduler every minute
  cron.schedule("* * * * *", async () => {
    console.log("Checking APIs due for monitoring...");

    try {
      const apis = await MonitoredAPI.find({ isActive: true });

      for (const api of apis) {
        const interval = api.monitoringInterval || 1;

        const lastChecked = api.lastCheckedAt
          ? new Date(api.lastCheckedAt).getTime()
          : 0;

        const elapsedMinutes =
          (Date.now() - lastChecked) / (1000 * 60);

        // Check only when the API is due
        if (elapsedMinutes >= interval) {
          try {
            const result = await checkAPIHealth(api._id);

            console.log(
              `Checked ${api.name}: ${result.status} (${result.responseTime} ms)`
            );
          } catch (error) {
            console.error(
              `Monitoring failed for ${api.name}:`,
              error.message
            );
          }
        }
      }
    } catch (error) {
      console.error("Scheduler error:", error.message);
    }
  });
};

module.exports = { startMonitoringScheduler };
