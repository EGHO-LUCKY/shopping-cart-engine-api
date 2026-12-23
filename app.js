require('dotenv').config();
const express = require('express');
const categoryRoute = require('./routes/categoryRoute');
const productRoute = require('./routes/productRoute');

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
app.use('/api/', productRoute);
app.use('/api/', categoryRoute);

// HANDLES UNDEFINED ROUTES
app.get('/', (req, res) => {
    res.send("Oops! Page not found");
});

// START SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running at Port ${PORT}`)
})