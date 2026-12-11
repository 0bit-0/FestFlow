const Joi = require("joi");

const verifyEmailValidator = Joi.object({
  token: Joi.string().length(64).hex().required(),
});

module.exports = verifyEmailValidator;