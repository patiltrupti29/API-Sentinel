
const MonitoredAPI = require("../models/MonitoredAPI");

// Create a monitored API
const createMonitoredAPI = async (req, res) => {
  try {
    const { name, url, monitoringInterval } = req.body;

    if (!name || !url) {
      return res.status(400).json({
        success: false,
        message: "API name and URL are required",
      });
    }

    let parsedURL;

    try {
      parsedURL = new URL(url);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid URL",
      });
    }

    if (!["http:", "https:"].includes(parsedURL.protocol)) {
      return res.status(400).json({
        success: false,
        message: "Only HTTP and HTTPS URLs are allowed",
      });
    }

    const newAPI = await MonitoredAPI.create({
      name,
      url,
      monitoringInterval,
    });

    res.status(201).json({
      success: true,
      message: "API added successfully",
      data: newAPI,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add API",
      error: error.message,
    });
  }
};

// Get all monitored APIs
const getAllMonitoredAPIs = async (req, res) => {
  try {
    const APIs = await MonitoredAPI.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: APIs.length,
      data: APIs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch APIs",
      error: error.message,
    });
  }
};

// Get one monitored API
const getMonitoredAPIById = async (req, res) => {
  try {
    const API = await MonitoredAPI.findById(req.params.id);

    if (!API) {
      return res.status(404).json({
        success: false,
        message: "Monitored API not found",
      });
    }

    res.status(200).json({
      success: true,
      data: API,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid API ID",
    });
  }
};

// Update a monitored API
const updateMonitoredAPI = async (req, res) => {
  try {
    const allowedFields = ["name", "url", "monitoringInterval", "isActive"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.url !== undefined) {
      let parsedURL;

      try {
        parsedURL = new URL(updates.url);
      } catch {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid URL",
        });
      }

      if (!["http:", "https:"].includes(parsedURL.protocol)) {
        return res.status(400).json({
          success: false,
          message: "Only HTTP and HTTPS URLs are allowed",
        });
      }
    }

    const API = await MonitoredAPI.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!API) {
      return res.status(404).json({
        success: false,
        message: "Monitored API not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "API updated successfully",
      data: API,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update API",
      error: error.message,
    });
  }
};

// Delete a monitored API
const deleteMonitoredAPI = async (req, res) => {
  try {
    const API = await MonitoredAPI.findByIdAndDelete(req.params.id);

    if (!API) {
      return res.status(404).json({
        success: false,
        message: "Monitored API not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "API deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid API ID",
    });
  }
};

module.exports = {
  createMonitoredAPI,
  getAllMonitoredAPIs,
  getMonitoredAPIById,
  updateMonitoredAPI,
  deleteMonitoredAPI,
};
