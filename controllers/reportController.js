const Report = require("../models/Report");

const getReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reports.length,
      reports,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createReport = async (req, res) => {
  try {
    const file = req.file;

    const report = await Report.create({
      title: req.body.title,
      category: req.body.category,
      description: req.body.description,
      type: file ? "File Report" : "Text Report",
      fileName: file ? file.originalname : "No file",
      fileType: file ? file.mimetype : "Text",
      filePath: file ? `/uploads/${file.filename}` : "",
      createdBy: req.user?._id,
    });

    res.status(201).json({
      success: true,
      message: "Report created successfully",
      report,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    await report.deleteOne();

    res.json({
      success: true,
      message: "Report deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getReports,
  createReport,
  deleteReport,
};