const express = require("express");
const {
  getQuotations,
  createQuotation,
  getQuotationById,
  updateQuotation,
  deleteQuotation,
} = require("../controllers/quotationController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router
  .route("/")
  .get(protect, getQuotations)
  .post(protect, createQuotation);

router
  .route("/:id")
  .get(protect, getQuotationById)
  .put(protect, updateQuotation)
  .delete(protect, deleteQuotation);

module.exports = router;