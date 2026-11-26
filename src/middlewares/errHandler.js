const { ValidationError } = require("express-validation");
const { showErrorValidation } = require("../utils/errors");

exports.errHandler = (err, req, res, next) => {
    if (err instanceof ValidationError) {
        return res.status(err.statusCode).json({
            success: false,
            message: "Validation Error",
            details: showErrorValidation(err),
        });
    }

    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(statusCode).json({
        success: false,
        message: message,
    });
} 