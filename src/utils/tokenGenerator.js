const jwt = require('jsonwebtoken');
const configs = require("../configs/dotenvAccess");

exports.generateAccessToken = (id) => {
    return jwt.sign(
        {
            id
        },
        configs.jwt_secret,
        {
            expiresIn: "10m",

        }
    );
}

exports.generateRefreshToken = (email) => {
    return jwt.sign(
        {
            email
        },
        configs.jwt_secret,
        {
            expiresIn: "7d",

        }
    );
}