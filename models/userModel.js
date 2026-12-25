const { Schema, model } = require('mongoose');
const bcrypt = require('bcrypt');
const _ = require('lodash');

const userSchema = new Schema ({
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { 
        type: String, 
        required: true, 
        minlength: [6, "Password must be at least 6 characters long"],
        select: false
    },
    role: { type: String, enum: ["admin", "regular"], default: "regular" },
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    verificationTokenExpires: { type: Date }
}, { timestamps: true })

userSchema.pre("save", function () {
    if (this.email) {
        this.email = _.toLower(this.email);
    }
});

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    try {
        const passwordHash = await bcrypt.hash(this.password, 10);
        this.password = passwordHash;
    } catch (err) {
        console.log("Password Hashing failed");;
    }
});


module.exports = model('User', userSchema);