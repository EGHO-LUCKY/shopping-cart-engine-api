const { Schema, model } = require('mongoose');

const productSchema = new Schema ({
    name: { type: String, 
        required: [true, 'Product name is required'], 
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true
    },
    price: { 
        type: Number, 
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative'] 
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Category is required']
    }
}, { timestamps: true })


module.exports = model('Product', productSchema);