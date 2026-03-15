const { app, connectToDatabase } = require("../server");

module.exports = async (req, res) => {
  try {
    await connectToDatabase();
    return app(req, res);
  } catch (error) {
    console.error("Serverless handler error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
