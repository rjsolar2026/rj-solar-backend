const Quotation = require("../models/Quotation");

const generateQuoteNo = () => {
  return `RJQ-${Date.now().toString().slice(-6)}`;
};

const getQuotations = async (req, res) => {
  try {
    const quotations = await Quotation.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: quotations.length,
      quotations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.create({
      ...req.body,
      quoteNo: req.body.quoteNo || generateQuoteNo(),
      createdBy: req.user?._id,
    });

    res.status(201).json({
      success: true,
      message: "Quotation created successfully",
      quotation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getQuotationById = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    res.json({
      success: true,
      quotation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    const amount =
      req.body.amount !== undefined ? Number(req.body.amount) : quotation.amount;
    const gst =
      req.body.gst !== undefined ? Number(req.body.gst) : quotation.gst;

    const updatedQuotation = await Quotation.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        amount,
        gst,
        finalAmount: amount + (amount * gst) / 100,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.json({
      success: true,
      message: "Quotation updated successfully",
      quotation: updatedQuotation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteQuotation = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        message: "Quotation not found",
      });
    }

    await quotation.deleteOne();

    res.json({
      success: true,
      message: "Quotation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getQuotations,
  createQuotation,
  getQuotationById,
  updateQuotation,
  deleteQuotation,
};