const Joi = require("joi");

// 8-72 chars (bcrypt ignores anything past 72 bytes), at least one letter and one number
const password = Joi.string()
  .min(8)
  .max(72)
  .pattern(/[A-Za-z]/, "letter")
  .pattern(/\d/, "number")
  .required()
  .messages({
    "string.pattern.name": "Password must contain at least one letter and one number",
  });

const registerValidator = Joi.object({
  firstname: Joi.string().trim().max(100).required(),
  lastname: Joi.string().trim().max(100).allow("", null),
  username: Joi.string()
    .trim()
    .lowercase()
    .min(3)
    .max(30)
    .pattern(/^[a-z0-9_.]+$/)
    .required()
    .messages({ "string.pattern.base": "Username may only contain letters, numbers, dots and underscores" }),
  email: Joi.string().trim().lowercase().email().max(255).required(),
  phone: Joi.string().trim().pattern(/^[0-9+\-\s]{7,20}$/).allow("", null),
  password,

  // student details (all optional)
  gender: Joi.string().valid("Male", "Female", "Other"),
  dob: Joi.date().iso().max("now"),
  enrollmentNo: Joi.string().trim().max(50).allow("", null),
  department: Joi.string().trim().max(100).allow("", null),
  course: Joi.string().trim().max(100).allow("", null),
  yearOfStudy: Joi.string().trim().max(20).allow("", null),

  // belongs to a registered institution OR comes from an outside one
  institutionId: Joi.number().integer().positive(),
  externalInstitutionName: Joi.string().trim().max(200),
}).oxor("institutionId", "externalInstitutionName");

module.exports = { registerValidator, passwordRule: password };