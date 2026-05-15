const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: [
        "Sales",
        "Leads",
        "Customers",
        "Stock",
        "Payments",
        "Installation",
        "Service",
        "Legal Documents",
        "Company Documents",
        "Other",
      ],
      default: "Other",
    },

    description: {
      type: String,
      trim: true,
    },

    type: {
      type: String,
      enum: ["Text Report", "File Report"],
      default: "Text Report",
    },

    fileName: {
      type: String,
      default: "No file",
    },

    fileType: {
      type: String,
      default: "Text",
    },

    filePath: {
      type: String,
      default: "",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);