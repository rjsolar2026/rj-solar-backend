const express = require("express");
const router = express.Router();

const Lead = require("../models/Lead");
const Customer = require("../models/Customer");
const Quotation = require("../models/Quotation");
const Order = require("../models/Order");
const Stock = require("../models/Stock");

router.get("/", async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const customers = await Customer.countDocuments();
    const quotations = await Quotation.countDocuments();

    const recentLeads = await Lead.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const lowStock = await Stock.countDocuments({
      qty: { $lte: 5 },
    });

    const orders = await Order.find();

    const totalSales = orders.reduce((sum, order) => {
      return sum + (order.totalAmount || 0);
    }, 0);

    const pendingPayments = orders.reduce((sum, order) => {
      return sum + (order.pendingAmount || 0);
    }, 0);

    res.json({
      success: true,
      stats: {
        totalLeads,
        customers,
        quotations,
        lowStock,
        totalSales,
        pendingPayments,
        openServices: 0,
        todayFollowups: 0,
      },
      recentLeads,
      tasks: [
        "Follow up with new leads",
        "Check pending quotations",
        "Review low stock items",
        "Collect pending payments",
      ],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;