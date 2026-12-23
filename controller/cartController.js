const Product = require('../models/productModel');

const addItem = async (req, res) => {

    try {
    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to add item to cart. Please try again" });
    }
}