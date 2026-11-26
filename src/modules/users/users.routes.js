const express = require('express');
const usersController = require("./users.controller");
const { isAuth } = require("../../middlewares/authentication");
const { isAdmin } = require("../../middlewares/adminCheck");

const router = express.Router();

router.route("/")
    .get(isAuth, isAdmin, usersController.showUsers);

router.route("/me")
    .get(isAuth, usersController.showMe)
//     .patch(isAuth, usersController.updateMe);

// router.route("/:id")
//     .delete(isAuth, isAdmin, usersController.removeUser)
//     .patch(isAuth, isAdmin, usersController.updateUser);

module.exports = router;