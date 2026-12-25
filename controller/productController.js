const Product = require('../models/productModel');

const createProduct = async (req, res) => {
    const { name, description, price, stock, category } = req.body;
    if ( !name || !description || !price || !stock || !category ) return res.status(400)
        .json({ message: "Missing fields(s)" })

    try {
        const product = await Product.create({
            name,
            description,
            price,
            stock,
            category
        })

        return res.status(201).json({ message: "Product created successfully", product });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to create product. Please try again" });
    }
}

const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        if (!products) return res.status(404)
            .json({ message: "No product available." });

        return res.status(200).json({ products });
    } catch(err){
        console.log(err.message);
        return res.status(500).json({ message: "Unable to retrieve products. Please try again"});
    }
}

const getProductById = async (req, res) => {
    const id = req.params.id;

    try{
        const product = await Product.findById(id).populate('category', 'name');;
        if (!product) return res.status(404)
            .json({ message: `Product with ID: ${id} not found.` });

        return res.status(200).json({ product });
    } catch(err) {
        console.log(err);
        return res.status(500).json({ message: "Unable to retrieve product. Please try again"});
    }
}

const updateProductById = async (req, res) => {
    const id = req.params.id;
    const { name, description, price, stock, category } = req.body;
    const update = {};
    
    if (name !== undefined) update.name = name;
    if (description !== undefined) update.description = description;
    if (price !== undefined) update.price = price;
    if (category !== undefined) update.category = category;
    if (stock !== undefined) update.stock = stock;

    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            update,
            {returnDocument: 'after'}
        ).populate('category', 'name');

        if (!updatedProduct) return res.status(404)
            .json({ message: `Product with ID: ${id} not found.` });

        return res.status(200).json({ message: "Updated successfully", updatedProduct });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ messasge: "Unable to update product. Please try again." });
    }
}

const deleteProductById = async (req, res) => {
    const id = req.params.id;

    try {
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) return res.status(404)
            .json({ message: `Product with ID: ${id} not found.`});

        return res.status(200).json({ message: "Product deleted successfully", deletedProduct });
    
    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to delete product. Please try again." });
    }
}

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProductById,
    deleteProductById
}