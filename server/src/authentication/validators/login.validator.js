const Joi = require("joi");

const loginValidator = Joi.object({
  // email or username
  identifier: Joi.string().trim().max(255).required(),
  password: Joi.string().max(72).required(),
});

module.exports = loginValidator;