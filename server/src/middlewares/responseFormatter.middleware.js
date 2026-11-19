const { getReasonPhrase } = require("http-status-codes");

function responseFormatter(req, res, next) {
  // Keep a reference to the original res.json, then wrap it
  const originalJson = res.json;

  res.json = (data) => {
    const statusCode = res.statusCode;
    const isSuccess = statusCode >= 200 && statusCode < 300;

    // res.json() can be called with null / undefined, so guard before reading properties
    const isObject = data !== null && typeof data === "object";

    const response = {
      status: isSuccess ? "success" : "error",
      statusCode,
      message: getReasonPhrase(statusCode),
    };

    if (isSuccess) {
      response.data = isObject && data.pagination ? data.data : data ?? null;
    } else {
      response.error = data ?? null;
    }

    if (isObject) {
      if (data.pagination) response.pagination = data.pagination;
      if (data.summary) response.summary = data.summary;
      if (data.stats) response.stats = data.stats;
    }

    // call() keeps `this` as the real response object
    return originalJson.call(res, response);
  };

  next();
}

module.exports = responseFormatter;
