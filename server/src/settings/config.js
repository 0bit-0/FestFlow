const fs = require("fs");
const path = require("path");
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const swaggerUi = require("swagger-ui-express");
const { StatusCodes } = require("http-status-codes");

const swaggerSpecs = require("./swagger.config.js");
const routes = require("./routes.js");
const ApiError = require("../helpers/ApiError.js");
const responseFormatter = require("../middlewares/responseFormatter.middleware.js");
const expressWinstonLogger = require("../middlewares/expressWinston.middleware.js");
const { notFoundHandler, errorHandler } = require("../middlewares/errorHandler.middleware.js");

function configureApp(app) {
  // ---------- Security ----------
  // CSP is off because this is a JSON API (and it keeps Swagger UI working)
  app.use(helmet({ contentSecurityPolicy: false }));

  // ---------- CORS ----------
  // Extra origins come from .env, e.g. CORS_ORIGINS=https://festflow.com,https://admin.festflow.com
  const envOrigins = (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:3000",
    /\.app\.github\.dev$/, // GitHub Codespaces
    /\.devtunnels\.ms$/, // VS Code Dev Tunnels
    ...envOrigins,
  ];

  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (mobile apps, Postman, curl)
        if (!origin) return callback(null, true);

        const isAllowed = allowedOrigins.some((o) =>
          o instanceof RegExp ? o.test(origin) : o === origin
        );

        if (isAllowed) return callback(null, true);
        callback(new ApiError(StatusCodes.FORBIDDEN, `CORS blocked: ${origin}`));
      },
      credentials: true,
    })
  );

  // ---------- Body parsing ----------
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser()); // needed to read the refresh-token cookie

  // ---------- Logging ----------
  // access.log lives in the project's logs/ folder (add logs/ to .gitignore)
  const logDir = path.join(__dirname, "..", "..", "logs");
  fs.mkdirSync(logDir, { recursive: true });
  const accessLogStream = fs.createWriteStream(path.join(logDir, "access.log"), {
    flags: "a",
  });
  app.use(morgan("combined", { stream: accessLogStream }));
  app.use(expressWinstonLogger);

  // ---------- Response format ----------
  app.use(responseFormatter);

  // ---------- Basic routes (must come BEFORE the 404 handler) ----------
  app.get("/", (req, res) => {
    res.send("Server is running");
  });

  app.get("/health", (req, res) => {
    res.json({ uptime: process.uptime(), timestamp: new Date().toISOString() });
  });

  // Swagger docs (hidden in production)
  if (process.env.NODE_ENV !== "production") {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
  }

  // ---------- API routes ----------
  app.use("/v1", routes);

  // ---------- 404 + error handling (sequence is important, keep these last) ----------
  app.use(notFoundHandler);
  app.use(errorHandler);
}

module.exports = configureApp;