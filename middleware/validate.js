const { Types } = require('mongoose');


const isValidId = (id) => {
        if (!Types.ObjectId.isValid(id)) return false
        return true
}

const validateId = (req, res, next) => {
        const id = req.params.id;
        if (!isValidId(id)) return res.status(400).json({message: `Invalid ID: ${id}`});
        next();
}

  module.exports = validateId