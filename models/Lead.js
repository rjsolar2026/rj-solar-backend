const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    requirement: {
      type: String,
      trim: true,
    },

    source: {
      type: String,
      enum: [
        "Website",
        "Instagram",
        "Facebook",
        "Google Ads",
        "Reference",
        "Walk-in",
        "Phone Call",
        "Other",
      ],
      default: "Website",
    },

    status: {
      type: String,
      enum: [
        "New Lead",
        "Interested",
        "Site Visit",
        "Quotation Sent",
        "Follow-up",
        "Converted",
        "Lost",
      ],
      default: "New Lead",
    },

    followUp: {
      type: Date,
    },

    assignedTo: {
      type: String,
      trim: true,
    },

    priority: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Medium",
    },

    notes: {
      type: String,
      trim: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);