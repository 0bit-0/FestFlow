const { StatusCodes } = require("http-status-codes");
const ApiError = require("../helpers/ApiError.js");

// Usage: router.post("/login", validate(loginValidator), controller.login)
const validate = (schema, property = "body") => (req, res, next) => {
  const { value, error } = schema.validate(req[property], {
    abortEarly: false, // report every problem, not just the first
    stripUnknown: true, // drop fields we didn't define
  });

  if (error) {
    const details = error.details.map((d) => ({
      field: d.path.join("."),
      message: d.message.replace(/"/g, ""),
    }));
    return next(new ApiError(StatusCodes.BAD_REQUEST, "Validation failed", details));
  }

  req[property] = value;
  next();
};

module.exports = validate;