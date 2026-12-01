const swaggerJsDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Express API",
      version: "1.0.0",
      description: "API documentation for my Express application",
    },
    servers: [
      {
        url: process.env.ENVIRONMENT == "development" ? "https://localhost:5000":"https://ecomproject-ql2y.onrender.com/" ,
        description: "Development server",
      },
    ],
  },

  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;