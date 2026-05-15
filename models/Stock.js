const mongoose = require("mongoose");

const stockSchema = new mongoose.Schema(
  {
    item: {
      type: String,
      required: true,
      trim: true,
    },

    sku: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["Panel", "Inverter", "Battery", "Street Light", "Accessory"],
      default: "Panel",
    },

    brand: {
      type: String,
      trim: true,
    },

    purchase: {
      type: Number,
      required: true,
      default: 0,
    },

    selling: {
      type: Number,
      required: true,
      default: 0,
    },

    qty: {
      type: Number,
      required: true,
      default: 0,
    },

    min: {
      type: Number,
      required: true,
      default: 0,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Stock", stockSchema);