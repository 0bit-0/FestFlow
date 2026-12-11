const Joi = require("joi");
const { passwordRule } = require("./register.validator.js");

const resetPasswordValidator = Joi.object({
  token: Joi.string().length(64).hex().required(),
  password: passwordRule,
});

module.exports = resetPasswordValidator;