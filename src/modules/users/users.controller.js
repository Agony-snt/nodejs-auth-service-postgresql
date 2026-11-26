const { isValidObjectId } = require("mongoose");
const usersRepo = require("../../repositories/users.repository");
const { successResponse, errorResponse } = require("../../utils/responses");
const bcrypt = require("bcrypt");

exports.showMe = async (req, res, next) => {
    try {
        const userID = req.user.id;
        const userInfo = await usersRepo.findMe(userID);
        return successResponse(res, 202, userInfo);
    } catch (err) {
        next(err);
    }
};

exports.showUsers = async (req, res, next) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(
            100,
            Math.max(1, Number(req.query.limit) || 10)
        );

        const { users, totalUsers } = await usersRepo.showAll(page, limit);

        if (totalUsers === 0) {
            return errorResponse(res, 404, "No users found!");
        }

        const totalPages = Math.ceil(totalUsers / limit);

        return successResponse(res, 200, {
            users,
            page,
            limit,
            totalUsers,
            totalPages
        });
    } catch (err) {
        next(err);
    }
};

// exports.updateMe = async (req, res, next) => {
//     try {
//         const userID = req.user._id;
//         if (!isValidObjectId(userID)) {
//             return errorResponse(res, 400, "Invalid User ID");
//         }
//         const updates = req.body;
//         if (updates.role) {
//             return errorResponse(res, 403, "Role update is not allowed");
//         }
//         if (updates.email) {
//             return errorResponse(res, 403, "Email update is not allowed");
//         }
//         if (updates.fullname) {
//             return errorResponse(res, 403, "Fullname update is not allowed");
//         }
//         if (updates.password) {
//             const newPassword = bcrypt.hashSync(updates.password, 10);
//             updates.password = newPassword;
//         }
//         const user = await userModel.findByIdAndUpdate(userID, updates, { new: true, runValidators: true });
//         if (!user) {
//             return errorResponse(res, 404, "User not found");
//         }
//         return successResponse(res, 200, "Account details updated successfully");
//     } catch (err) {
//         next(err);
//     }
// };

// exports.removeUser = async (req, res, next) => {
//     try {
//         const userID = req.params.id;
//         if (!isValidObjectId(userID)) {
//             return errorResponse(res, 400, "Invalid User ID");
//         }
//         const user = await userModel.findByIdAndDelete(userID);
//         if (!user) {
//             return errorResponse(res, 404, "User not found");
//         }
//         return successResponse(res, 200, "User got removed successfully");
//     } catch (err) {
//         next(err);
//     }
// };

// exports.updateUser = async (req, res, next) => {
//     try {
//         const userID = req.params.id;
//         if (!isValidObjectId(userID)) {
//             return errorResponse(res, 400, "Invalid User ID");
//         }
//         const updates = req.body;
//         if (updates.password) {
//             const newPassword = bcrypt.hashSync(updates.password, 10);
//             updates.password = newPassword;
//         }
//         const user = await userModel.findByIdAndUpdate(userID, updates, { new: true, runValidators: true });
//         if (!user) {
//             return errorResponse(res, 404, "User not found");
//         }
//         return successResponse(res, 200, "User details updated successfully");
//     } catch (err) {
//         next(err);
//     }
// };
