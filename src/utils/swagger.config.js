const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Productos",
      version: "1.0.0",
      description:
        "Documentacion generada con Swagger para el API de Productos",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Swagger UI",
      },
    ],
    components: {
      schemas: {
        Product: {
          type: "object",
          properties: {
            ProductID: {
              type: "integer",
              allowNull: false,
              autoIncrement: true,
              description: "ID del producto"
            },
            productName: {
              type: "string (40)",
              description: "Nombre del producto",
              allowNull: false,
              unique: true
            },
            supplierID: {
              type: "integer",
              default: 1,
              allowNull: false,
              description: "ID del proveedor"
            },
            categoryID: {
              type: "integer",
              description: "ID de la categoría",
              default: 1,
              allowNull: false
            },
            quantityPerUnit: {
              type: "string",
              description: "Cantidad de unidades por producto",
              default: "10 boxes x 20 bags",
              allowNull: false
            },
            unitPrice: {
              type: "number",
              description: "Precio unitario del producto",
              allowNull: false
            },
            unitsInStock: {
              type: "integer",
              description: "Cantidad de unidades en stock",
              default: 0,
              allowNull: false
            },
            unitsOnOrder: {
              type: "integer",
              description: "Cantidad de unidades en pedido",
              default: 0,
              allowNull: false
            },
            reorderLevel: {
              type: "integer",
              description: "Nivel de reorden",
              default: 0,
              allowNull: false
            },
            discontinued: {
              type: "boolean",
              description: "Producto discontinuado",
              default: false,
              allowNull: false
            },
          }
        }
      }
    }
  },
  apis: ["./src/controllers/controllerProducts.js"],
};  

const swaggerDocs = swaggerJsdoc(swaggerOptions);

module.exports = { swaggerDocs, swaggerUi };
