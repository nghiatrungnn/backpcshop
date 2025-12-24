    const express = require('express');
    const cors = require('cors');
    const productRoutes = require('./routes/product.routes');
    const authRoutes = require('./routes/auth.routes');
    const orderRoutes = require('./routes/order.routes'); // ✅
    const reviewRoutes = require('./routes/review.routes');

    const app = express();

    app.use(cors());
    app.use(express.json());

    app.use('/api/products', productRoutes);
    app.use('/api/auth', authRoutes);
    app.use('/api/orders', orderRoutes); // ✅
    app.use('/api/reviews', reviewRoutes);

    module.exports = app;
