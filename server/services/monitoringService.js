
const axios = require("axios");
const MonitoredAPI = require("../models/MonitoredAPI");
const CheckHistory = require("../models/CheckHistory");
const Incident = require("../models/Incident");

const updateIncident = async (api, status, errorMessage = "") => {
  if (status === "Down") {
    // Check if an incident is already open
    const existingIncident = await Incident.findOne({
      monitoredAPI: api._id,
      status: "Open",
    });

    // Avoid duplicate incidents
    if (!existingIncident) {
      await Incident.create({
        monitoredAPI: api._id,
        title: `${api.name} is Down`,
        description:
          errorMessage || `API returned an unhealthy response.`,
        severity: "High",
        status: "Open",
        startedAt: new Date(),
      });
    }
  }

  // Resolve an open incident when API recovers
  if (status === "Healthy") {
    const openIncident = await Incident.findOne({
      monitoredAPI: api._id,
      status: "Open",
    });

    if (openIncident) {
      const resolvedAt = new Date();

      openIncident.status = "Resolved";
      openIncident.resolvedAt = resolvedAt;
      openIncident.duration =
        Math.floor(
          (resolvedAt.getTime() -
            new Date(openIncident.startedAt).getTime()) /
            1000
        );

      await openIncident.save();
    }
  }
};

const checkAPIHealth = async (apiId) => {
  const api = await MonitoredAPI.findById(apiId);

  if (!api) {
    throw new Error("Monitored API not found");
  }

  const startTime = Date.now();

  try {
    const response = await axios.get(api.url, {
      timeout: 10000,
      maxContentLength: 1024 * 1024,
      validateStatus: () => true,
    });

    const responseTime = Date.now() - startTime;
    const statusCode = response.status;

    let status;

    if (statusCode >= 500) {
      status = "Down";
    } else if (statusCode >= 400 || responseTime > 2000) {
      status = "Degraded";
    } else {
      status = "Healthy";
    }

    await MonitoredAPI.findByIdAndUpdate(apiId, {
      status,
      lastCheckedAt: new Date(),
      lastResponseTime: responseTime,
      lastStatusCode: statusCode,
    });

    await CheckHistory.create({
      monitoredAPI: apiId,
      status,
      responseTime,
      statusCode,
      checkedAt: new Date(),
    });

    await updateIncident(api, status);

    return {
      success: true,
      status,
      responseTime,
      statusCode,
    };
  } catch (error) {
    const responseTime = Date.now() - startTime;

    await MonitoredAPI.findByIdAndUpdate(apiId, {
      status: "Down",
      lastCheckedAt: new Date(),
      lastResponseTime: responseTime,
      lastStatusCode: null,
    });

    await CheckHistory.create({
      monitoredAPI: apiId,
      status: "Down",
      responseTime,
      statusCode: null,
      errorMessage: error.message,
      checkedAt: new Date(),
    });

    await updateIncident(api, "Down", error.message);

    return {
      success: false,
      status: "Down",
      responseTime,
      error: error.message,
    };
  }
};

module.exports = { checkAPIHealth };
