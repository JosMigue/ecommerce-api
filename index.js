require('dotenv').config();
const authRoutes = require('./api/routes/auth.routes');
const productRoutes = require('./api/routes/product.routes');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const connectDB = require('./api/lib/mongo');
connectDB();

app.use(express.json());
app.use('/api', [authRoutes, productRoutes]);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});