const successResponse = (res, statusCode, data) => {
    return res.status(statusCode).json({ success: true, message: data });
}

const errorResponse = (res, statusCode, data) => {
    return res.status(statusCode).json({ success: false, message: data });
}

module.exports = { successResponse, errorResponse };