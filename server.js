
const express = require('express');
const app = express();

process.loadEnvFile();
const port = process.env.PORT || 3000;

const sequelize = require('./src/config/connection');

const { swaggerUi, swaggerDocs } = require('./src/utils/swagger.config');

let dbOk = false;

app.use(async (req, res, next) => {
    try {
        if (!dbOk) {
            await sequelize.authenticate();
            dbOk = true;
        }
        next();
    } catch (error) {
        console.log('Database connection error:', error);
        res.status(500).send({error: 'Database connection error', descripcion: error.message});
    }
});

const routerIndex = require('./src/routes/routerIndex');
// Swagger Config
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs))

app.use('/', routerIndex);


app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
  console.log(`Documentacion Swagger disponible en http://localhost:${port}/api-docs`);
});