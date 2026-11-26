const usersRepo = require("../../repositories/users.repository");
const { successResponse, errorResponse } = require("../../utils/responses");
const { generateAccessToken, generateRefreshToken } = require("../../utils/tokenGenerator");
const configs = require("../../configs/dotenvAccess");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res, next) => {
    try {
        const { fullname, username, email, password } = req.body;

        const alreadyExists = await usersRepo.chechEmailAndUsername(email, username);
        if (alreadyExists) {
            return errorResponse(res, 400, "Username or Email already exists");
        }

        const userLength = await usersRepo.usersCount();
        const role = Number(userLength) === 0 ? "ADMIN" : "USER";
        const refreshToken = generateRefreshToken(email);
        const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await usersRepo.registerUser(fullname, username, email, hashedPassword, role, hashedRefreshToken);

        const accessToken = generateAccessToken(user.id);
        res.cookie("access-token", accessToken, {
            sameSite: "strict",
            maxAge: 10 * 60 * 1000, // 10 minutes
        });

        res.cookie("refresh-token", refreshToken, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        return successResponse(res, 201, "User registered successfully");
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { identifier, password } = req.body;
        const user = await usersRepo.loginUser(identifier);
        if (!user) {
            return errorResponse(res, 404, "User not found");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return errorResponse(res, 401, "Invalid password");
        }

        const refreshToken = generateRefreshToken(user.email);
        const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
        await usersRepo.updateRefreshToken(user.id, hashedRefreshToken);

        const accessToken = generateAccessToken(user.id);
        res.cookie("access-token", accessToken, {
            sameSite: "strict",
            maxAge: 10 * 60 * 1000, // 10 minutes
        });

        res.cookie("refresh-token", refreshToken, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        return successResponse(res, 200, "Logged in successfully");
    } catch (err) {
        next(err);
    }
};

exports.logout = async (req, res, next) => {
    try {
        await usersRepo.logout(req.user.id);
        res.clearCookie("access-token");
        res.clearCookie("refresh-token");
        return successResponse(res, 200, "Logged out successfully");
    } catch (err) {
        next(err);
    }
};

exports.checkAuth = async (req, res, next) => {
    try {
        return successResponse(res, 202, "User is Authenticated");
    } catch (err) {
        next(err);
    }
};

exports.removeAccount = async (req, res, next) => {
    try {
        const userID = req.user.id;

        await usersRepo.removeAccount(userID);
        return successResponse(res, 200, "Account removed successfully");
    } catch (err) {
        next(err);
    }
};

exports.refresh = async (req, res, next) => {
    try {
        const token = req.cookies["refresh-token"];
        if (!token) {
            return errorResponse(res, 401, "Login required !");
        }

        const payload = jwt.verify(token, configs.jwt_secret);
        if (!payload) {
            return errorResponse(res, 401, "Login required !");
        }

        const user = await usersRepo.findByEmail(payload.email);
        if (!user) {
            return errorResponse(res, 401, "Login required !");
        }

        const isMatch = await bcrypt.compare(token, user.refreshtoken);
        if (!isMatch) {
            return errorResponse(res, 401, "Login required !");
        }

        const newAccess = generateAccessToken(user.id);
        res.cookie("access-token", newAccess, {
            sameSite: "strict",
            maxAge: 10 * 60 * 1000, // 10 minutes
        });

        return successResponse(res, 200, "Token got refreshed successfully.");
    } catch (err) {
        next(err);
    }
};