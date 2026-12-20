
const { checkAPIHealth } = require("../services/monitoringService");

const runHealthCheck = async (req, res) => {
  try {
    const result = await checkAPIHealth(req.params.id);

    res.status(200).json({
      success: true,
      message: "API health check completed",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { runHealthCheck };
