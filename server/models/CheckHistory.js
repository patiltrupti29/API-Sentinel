
const mongoose = require("mongoose");

const checkHistorySchema = new mongoose.Schema(
  {
    monitoredAPI: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MonitoredAPI",
      required: true,
    },

    status: {
      type: String,
      enum: ["Healthy", "Degraded", "Down"],
      required: true,
    },

    responseTime: {
      type: Number,
      default: null,
    },

    statusCode: {
      type: Number,
      default: null,
    },

    errorMessage: {
      type: String,
      default: null,
    },

    checkedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

checkHistorySchema.index({ monitoredAPI: 1, checkedAt: -1 });

const CheckHistory = mongoose.model("CheckHistory", checkHistorySchema);

module.exports = CheckHistory;
