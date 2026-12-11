const Joi = require("joi");

const resendVerificationValidator = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
});

module.exports = resendVerificationValidator;