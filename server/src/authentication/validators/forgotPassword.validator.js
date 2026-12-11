const Joi = require("joi");

const forgotPasswordValidator = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
});

module.exports = forgotPasswordValidator;