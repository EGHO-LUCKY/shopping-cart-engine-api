const { Schema, model } = require('mongoose');

const cartItemSchema = new Schema ({
    product: {
        type: Schemaa.Types.ObjectId,
        ref: 'Product'
    }, 
    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be at least 1'],
        default: 1
    },
    price: {
        type: Number,
        required: true
    }
}, { _id: false }); // No need for separate _id for each item

const cartSchema = new Schema ({
    // user: {
    //     type: Schema.Types.ObjectId,
    //     ref: 'User',
    //     required: true,
    //     unique: true
    // }, This will be made function in the future project.
    
    items: [cartItemSchema]
}, { timestamps: true })


module.exports = model('Cart', cartSchema);