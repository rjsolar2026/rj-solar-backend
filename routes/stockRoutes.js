const express = require("express");

const {
  getStock,
  createStockItem,
  updateStockItem,
  deleteStockItem,
  createStockMovement,
  getStockMovements,
} = require("../controllers/stockController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(protect, getStock).post(protect, createStockItem);

router.route("/movements").get(protect, getStockMovements);

router.route("/movement").post(protect, createStockMovement);

router.route("/:id").put(protect, updateStockItem).delete(protect, deleteStockItem);

module.exports = router;