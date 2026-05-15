const Stock = require("../models/Stock");
const StockMovement = require("../models/StockMovement");

const getStock = async (req, res) => {
  try {
    const stock = await Stock.find().sort({ createdAt: -1 });
    const movements = await StockMovement.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      stock,
      movements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createStockItem = async (req, res) => {
  try {
    const stockItem = await Stock.create({
      ...req.body,
      createdBy: req.user?._id,
    });

    res.status(201).json({
      success: true,
      message: "Stock item created successfully",
      stockItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateStockItem = async (req, res) => {
  try {
    const stockItem = await Stock.findById(req.params.id);

    if (!stockItem) {
      return res.status(404).json({
        success: false,
        message: "Stock item not found",
      });
    }

    const updatedStockItem = await Stock.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.json({
      success: true,
      message: "Stock item updated successfully",
      stockItem: updatedStockItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteStockItem = async (req, res) => {
  try {
    const stockItem = await Stock.findById(req.params.id);

    if (!stockItem) {
      return res.status(404).json({
        success: false,
        message: "Stock item not found",
      });
    }

    await stockItem.deleteOne();

    res.json({
      success: true,
      message: "Stock item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createStockMovement = async (req, res) => {
  try {
    const { item, type, qty, reason, date } = req.body;

    if (!item || !type || !qty) {
      return res.status(400).json({
        success: false,
        message: "Item, type and quantity are required",
      });
    }

    const stockItem = await Stock.findOne({ item });

    if (!stockItem) {
      return res.status(404).json({
        success: false,
        message: "Stock item not found",
      });
    }

    const movementQty = Number(qty);

    if (type === "OUT" && stockItem.qty < movementQty) {
      return res.status(400).json({
        success: false,
        message: "Not enough stock available",
      });
    }

    if (type === "IN") {
      stockItem.qty += movementQty;
    } else {
      stockItem.qty -= movementQty;
    }

    await stockItem.save();

    const movement = await StockMovement.create({
      item,
      stockId: stockItem._id,
      type,
      qty: movementQty,
      reason,
      date,
      createdBy: req.user?._id,
    });

    res.status(201).json({
      success: true,
      message: "Stock movement recorded successfully",
      movement,
      stockItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getStockMovements = async (req, res) => {
  try {
    const movements = await StockMovement.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: movements.length,
      movements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getStock,
  createStockItem,
  updateStockItem,
  deleteStockItem,
  createStockMovement,
  getStockMovements,
};