
const mongoose = require("mongoose");
const CheckHistory = require("../models/CheckHistory");

const getAPIHistory = async (req, res) => {
  try {
    const apiId = req.params.id;

    // Validate MongoDB ID
    if (!mongoose.isValidObjectId(apiId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid API ID",
      });
    }

    // Fetch latest 50 health checks
    const history = await CheckHistory.find({
      monitoredAPI: apiId,
    })
      .sort({ checkedAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch API history",
      error: error.message,
    });
  }
};

module.exports = { getAPIHistory };
