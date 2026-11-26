const usersRepo = require("../repositories/users.repository");
const jwt = require("jsonwebtoken");
const { errorResponse } = require("../utils/responses");

exports.isAuth = async (req, res, next) => {
    try {
        const token = req.cookies["access-token"];
        if (!token) {
            return errorResponse(res, 401, "Please login first !!");
        }

        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if (!payload) {
            return errorResponse(res, 401, "Please login first !!");
        }

        const userID = payload.id;
        const user = await usersRepo.findById(userID);
        if (!user) {
            return errorResponse(res, 401, "Please login first !!");
        }

        req.user = user;
        return next();
    } catch (err) {
        next(err);
    }
};
