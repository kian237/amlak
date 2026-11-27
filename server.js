
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./db');
const propertyRoutes = require('./routes/properties');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // برای base64

// فایل‌های استاتیک
app.use(express.static(path.join(__dirname, '../public')));

// API
app.use('/api/properties', propertyRoutes);

// روت اصلی
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// اتصال به دیتابیس و اجرا
connectDB().then(() => {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`🚀 Server running: http://localhost:${PORT}`);
    });
});