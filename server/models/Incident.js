
const mongoose = require("mongoose");

const incidentSchema = new mongoose.Schema(
  {
    monitoredAPI: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MonitoredAPI",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "High",
    },

    status: {
      type: String,
      enum: ["Open", "Resolved"],
      default: "Open",
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },

    resolvedAt: {
      type: Date,
      default: null,
    },

    duration: {
      type: Number,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

incidentSchema.index({ monitoredAPI: 1, status: 1 });

const Incident = mongoose.model("Incident", incidentSchema);

module.exports = Incident;
