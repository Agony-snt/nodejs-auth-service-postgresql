const { errorResponse } = require('../utils/responses');

exports.isAdmin = (req, res, next) => {
    const userRole = req.user.role;

    if (userRole === "ADMIN") return next();

    return errorResponse(res, 403, "Access denied !!");
}