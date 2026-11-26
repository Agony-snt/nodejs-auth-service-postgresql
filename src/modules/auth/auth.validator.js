const { Joi } = require("express-validation");

exports.signupValidator = {
    body: Joi.object({
        fullname: Joi.string().min(3).max(50).required(),
        username: Joi.string().min(4).max(30).pattern(/^[a-zA-Z][a-zA-Z0-9_]+$/).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(8).max(64).required(),
    })
};

exports.signinValidator = {
    body: Joi.object({
        identifier: Joi.alternatives().try(
            Joi.string().email(),
            Joi.string().min(4).max(30)
        ).required(),
        password: Joi.string().required()
    })
}
