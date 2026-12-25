const Product = require('../models/productModel');
const Cart = require('../models/cartModel');

const showCart = async (req, res) => {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) return res.status(404)
        .json({ message: "No cart available" });
    
    const total = calculateCartTotal(cart);

    return res.status(200).json({ cart, total });
}

const addItem = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        if (quantity < 1) return res.status(400)
            .json({ message: "Quantity must be at least 1" });

        // Check product exists
        const product = await Product.findById(productId);
        if (!product) return res.status(404)
            .json({ message: "Product not found." });

        // Check stock
        if (product.stock < quantity) return res.status(400)
            .json({ message: `${product.stock} unit(s) available` });

        product.stock -= quantity;

        // Find user's cart
        let cart = await Cart.findOne({ user: userId });

        // creates a new cart if cart is not available
        if (!cart) {
            cart = await Cart.create({
                user: userId,
                items: [{ product: productId, quantity, price: product.price }]
            });
        } else {
            // Checks if product already in cart
            const itemIndex = cart.items.findIndex(
                (item) => item.product.toString() === productId
            );
            
            if (itemIndex > -1) {
                // Already in cart, increase quantity
                cart.items[itemIndex].quantity += quantity;
            } else {
                // Add new product
                cart.items.push({ product: productId, quantity, price: product.price });
            }
            await cart.save();
        }
        await product.save();
        
        const total = calculateCartTotal(cart);
        await cart.populate('items.product', 'name price stock');
        return res.status(200).json({ message: 'Item added to cart', cart, total });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to add item to cart. Please try again" });
    }
}

const removeItem = async (req, res) => {
    const { id } = req.params;

    try {
        const cart = await Cart.findOne({ user: req.user.id });
        
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        const itemIndex = cart.items.findIndex(
            (item) => item.product.toString() === id
        );

        if (itemIndex === -1) return res.status(404)
            .json({ message: `Item with ID: ${id} not in cart`});

        // Update product stock
        const product = await Product.findById(id);
        product.stock += cart.items[itemIndex].quantity

        cart.items = cart.items.filter(
            (item) => item.product.toString() !== id
        );

        const total = calculateCartTotal(cart);

        await cart.save();
        await cart.populate('items.product', 'name price stock')
        await product.save();

        return res.status(200).json({ message: "Item removed from cart", cart, total });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to remove item from cart. Please try again" });
    }
}

const updateQuantity = async (req, res) => {
    const { id } = req.params;
    const { quantity } = req.body;

    try {
        const cart = await Cart.findOne({ user: req.user.id });

        if (!cart) return res.status(404)
            .json({ message: "Cart not found" });

        const itemIndex = cart.items.findIndex(
            (item) => item.product.toString() === id
        );

        if (itemIndex == -1) return res.status(404)
            .json({ message: `Item with ID: ${id} not found.`});

        const product = await Product.findById(id);
        
        // Update product stock and cart
        product.stock += cart.items[itemIndex].quantity;
        product.stock -= quantity;
        
        if (product.stock < 0) return res.status(400)
            .json({ message: 'Stock available is less than quantity' });

        cart.items[itemIndex].quantity = quantity;

        const total = calculateCartTotal(cart);

        await product.save();
        await cart.save();
        await cart.populate('items.product', 'name price stock');

        return res.status(200).json({ message: "Quantity updated successfully", cart, total });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to update quantity. Please try again."})
    }
}

const calculateCartTotal = (cart) => {
    const totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return totalPrice;
}

module.exports = {
    showCart,
    addItem,
    removeItem,
    updateQuantity,
}