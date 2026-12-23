const Category = require('../models/categoryModel');

const createCategory = async (req, res) => {
    const { name, description } = req.body;
    if ( !name ) return res.status(400)
        .json({ message: "Missing fields(s)" })

    try {
        const category = await Category.create({
            name,
            description
        })

        return res.status(201).json({ message: "Category created successfully", category });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to create category. Please try again" });
    }
}

const getCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        if (!categories) return res.status(404)
            .json({ message: "No category available." });

        return res.status(200).json({ categories });
    } catch(err){
        console.log(err.message);
        return res.status(500).json({ message: "Unable to retrieve categories. Please try again" });
    }
}

const updateCategoryById = async (req, res) => {
    const id = req.params.id;
    const { name, description } = req.body;
    const update = {};
    
    if (name !== undefined) update.name = name;
    if (description !== undefined) update.description = description;

    try {
        const updatedCategory = await Category.findByIdAndUpdate(
            id,
            update,
            {returnDocument: 'after'}
        );

        return res.status(200).json({ message: "Updated successfully", updatedCategory });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ messasge: "Unable to update category. Please try again." });
    }
}

module.exports = {
    createCategory,
    getCategories,
    updateCategoryById
}