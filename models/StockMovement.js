const mongoose = require("mongoose");

const stockMovementSchema = new mongoose.Schema(
  {
    item: {
      type: String,
      required: true,
      trim: true,
    },

    stockId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stock",
    },

    type: {
      type: String,
      enum: ["IN", "OUT"],
      required: true,
    },

    qty: {
      type: Number,
      required: true,
    },

    reason: {
      type: String,
      enum: ["Purchase", "Project Use", "Sales Order", "Damage", "Return"],
      default: "Purchase",
    },

    date: {
      type: Date,
      default: Date.now,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("StockMovement", stockMovementSchema);