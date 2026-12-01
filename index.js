
require('node:dns').setServers(['1.1.1.1', '8.8.8.8']);
require('dotenv').config();

const express = require('express');
const app = express();

const dbConnection = require('./config/dbConnection');

const authRouter = require('./routes/authrouter');
const userRouter = require('./routes/userRouter');
const adminRouter = require('./routes/adminRouter');
const vendorRouter = require('./routes/vendorRouter');
const cors = require ('cors')
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

// Middleware
app.use(express.json());
app.use(cors())
app.use(express.urlencoded({ extended: true }));

// Database Connection
dbConnection();

// Swagger Documentation
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// API Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/user', userRouter);
app.use('/api/v1/admin', adminRouter);
app.use('/api/v1/vendor', vendorRouter);

// Server
const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Swagger Docs: http://localhost:${port}/api-docs`);
});
