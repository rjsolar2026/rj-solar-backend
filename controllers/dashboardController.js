const Lead = require("../models/Lead");
const Customer = require("../models/Customer");
const Quotation = require("../models/Quotation");
const Order = require("../models/Order");
const Stock = require("../models/Stock");
const Report = require("../models/Report");

const getDashboardData = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const customers = await Customer.countDocuments();
    const quotations = await Quotation.countDocuments();
    const orders = await Order.countDocuments();
    const reports = await Report.countDocuments();

    const orderData = await Order.find();
    const stockData = await Stock.find();

    const totalSales = orderData.reduce(
      (sum, order) => sum + Number(order.amount || 0),
      0
    );

    const lowStock = stockData.filter((item) => item.qty <= item.min).length;

    const recentLeads = await Lead.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalLeads,
        customers,
        totalSales,
        pendingPayments: 0,
        quotations,
        lowStock,
        openServices: 0,
        todayFollowups: 0,
        orders,
        reports,
      },
      recentLeads,
      tasks: [
        "Follow up with new solar leads",
        "Check low stock items",
        "Review pending quotations",
        "Update order delivery status",
      ],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getDashboardData };