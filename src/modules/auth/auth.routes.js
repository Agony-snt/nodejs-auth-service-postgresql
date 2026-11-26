const express = require('express');
const authController = require("./auth.controller");
const { validate } = require("express-validation");
const { signinValidator, signupValidator } = require("./auth.validator");
const { isAuth } = require("../../middlewares/authentication");

const router = express.Router();

router.route("/register")
    .post(validate(signupValidator, { statusCode: 400 }, { abortEarly: false }), authController.register);

router.route("/login")
    .post(validate(signinValidator, { statusCode: 400 }, { abortEarly: false }), authController.login);

router.route("/logout")
    .post(isAuth, authController.logout);

router.route("/check")
    .get(isAuth, authController.checkAuth);

router.route("/remove-account")
    .delete(isAuth, authController.removeAccount);

router.route("/refresh")
    .post(authController.refresh);


module.exports = router;