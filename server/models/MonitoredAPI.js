
const mongoose = require("mongoose");

const monitoredAPISchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "API name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    url: {
      type: String,
      required: [true, "API URL is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["Unknown", "Healthy", "Degraded", "Down"],
      default: "Unknown",
    },

    monitoringInterval: {
      type: Number,
      default: 60,
      min: 10,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    lastCheckedAt: {
      type: Date,
      default: null,
    },

    lastResponseTime: {
      type: Number,
      default: null,
    },

    lastStatusCode: {
      type: Number,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const MonitoredAPI = mongoose.model("MonitoredAPI", monitoredAPISchema);

module.exports = MonitoredAPI;
