const express = require("express");
const router = express.Router();

const {
  createMonitoredAPI,
  getAllMonitoredAPIs,
  getMonitoredAPIById,
  updateMonitoredAPI,
  deleteMonitoredAPI,
} = require("../controllers/monitoredAPIController");

const { getAllIncidents } = require("../controllers/incidentController");
const { getAPIHistory } = require("../controllers/historyController");
const { runHealthCheck } = require("../controllers/monitoringController");

// Create a monitored API
router.post("/", createMonitoredAPI);

// Get all incidents
router.get("/incidents/all", getAllIncidents);

// Run manual health check
router.post("/:id/check", runHealthCheck);

// Get API check history
router.get("/:id/history", getAPIHistory);

// Get all monitored APIs
router.get("/", getAllMonitoredAPIs);

// Get one monitored API
router.get("/:id", getMonitoredAPIById);

// Update a monitored API
router.put("/:id", updateMonitoredAPI);

// Delete a monitored API
router.delete("/:id", deleteMonitoredAPI);

module.exports = router;