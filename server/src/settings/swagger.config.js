const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
  definition: {
    openapi: "3.1.0",
    info: {
      title: "FestFlow API",
      version: "0.1.0",
      description:
        "FestFlow: a multi-institution fest management platform (events, registrations, payments, tickets, results, certificates).",
      license: {
        name: "ISC",
        url: "https://opensource.org/licenses/ISC",
      },
      contact: {
        name: "CB",
        url: "https://imcb.in",
        email: "chandandeep95012@gmail.com",
      },
    },
    servers: [
      {
        url: process.env.API_URL || `http://localhost:${process.env.PORT || 3001}`,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  // only scan router files for @swagger comments
  apis: [path.join(__dirname, "..", "**", "*.router.js")],
};

module.exports = swaggerJsdoc(options);
