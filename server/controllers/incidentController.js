
const Incident = require("../models/Incident");

const getAllIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find()
      .populate("monitoredAPI", "name url")
      .sort({ startedAt: -1 });

    res.status(200).json({
      success: true,
      count: incidents.length,
      data: incidents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch incidents",
      error: error.message,
    });
  }
};

module.exports = { getAllIncidents };
