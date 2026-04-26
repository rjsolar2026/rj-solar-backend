const mongoose = require("mongoose");

const quotationSchema = new mongoose.Schema(
  {
    quoteNo: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    customer: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    projectType: {
      type: String,
      required: true,
      trim: true,
    },

    systemSize: {
      type: String,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      default: 0,
    },

    gst: {
      type: Number,
      default: 18,
    },

    finalAmount: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Draft", "Sent", "Approved", "Rejected", "Converted"],
      default: "Draft",
    },

    validTill: {
      type: Date,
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

quotationSchema.pre("save", function () {
  this.finalAmount = this.amount + (this.amount * this.gst) / 100;
});

module.exports = mongoose.model("Quotation", quotationSchema);