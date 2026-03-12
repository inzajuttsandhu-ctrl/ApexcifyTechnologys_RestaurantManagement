const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Import all routes
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const tableRoutes = require('./routes/tableRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');

// Middleware - JSON data read karne ke liye
app.use(express.json());

// Root route
app.get('/', (req, res) => {
    res.send('🍽️ Restaurant Management API Running');
});

// Use all routes
app.use('/', menuRoutes);
app.use('/', orderRoutes);
app.use('/', tableRoutes);
app.use('/', inventoryRoutes);

// Start server
app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
    console.log(`📝 APIs available at http://localhost:${port}`);
});