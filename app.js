require('dotenv').config();
const express = require('express');
const userRoute = require('./routes/userRoute');
const categoryRoute = require('./routes/categoryRoute');
const productRoute = require('./routes/productRoute');
const cartRoute = require('./routes/cartRoute');
const sendEmail = require('./utils/sendEmails');
const { authenticate } = require('./middleware/auth');

// INITIALIZE EXPRESS APP
const app = express();

// REGISTER MIDDLEWARE
app.use(express.json());


// CONNECT DB
require('./config/db')();

app.get('/', (req, res) => {
    res.send("Server is running")
});

// REGISTER ROUTES
app.use('/api/', userRoute);
app.use('/api/', productRoute);
app.use('/api/', authenticate, categoryRoute);
app.use('/api/', authenticate, cartRoute);

// HANDLES UNDEFINED ROUTES
app.use((req, res) => {
    res.status(404).json({ message: `Oops! Route ${req.originalUrl} not found` });
});

// START SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running at Port ${PORT}`)
})