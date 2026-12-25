const User = require('../models/userModel');
const validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const _ = require('lodash');
const sendEmails = require('../utils/sendEmails');
const crypto = require('crypto');
const verificationEmail = require('../templates/verificationEmail')
const passwordResetEmail = require('../templates/passwordResetEmail')

const createUser = async (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    
    if (!firstName || !lastName || !email || !password) return res.status(400)
        .json({message: "Missing field\(s\)"});

    if (!validator.isEmail(email)) return res.status(400)
        .json({message: "Invalid Email"});

    if (password.length < 6) return res.status(400)
        .json({ message: "Password must be at least 6 characters long" }); 

    try {
        const existingUser = await User.findOne({ email });
        console.log(existingUser);
        if (existingUser) return res.status(400)
            .json({ message: "Email already exist."});

        // Generate a secure verification token
        const verificationToken = crypto
            .randomBytes(32)
            .toString('hex');

        // Hash the token before storing it
        const hashedToken = crypto
            .createHash('sha256')
            .update(verificationToken)
            .digest('hex');

        // Create user
        const user = await User.create({
            firstName,
            lastName,
            email,
            password,
            verificationToken: hashedToken,
            verificationTokenExpires: Date.now() + 15 * 60 * 1000
        });

        // Verification link
        const verificationUrl =
            `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;


        const emailLower = _.toLower(email);
        sendEmails(
            emailLower,
            "User Verification",
            verificationEmail(lastName, verificationUrl, verificationToken)
        );

        return res.status(201).json({
            message: "Registration successful. Please check your email to verify your account",
            verificationToken,
            note: "I added verification token because Render's free tier does not support emails."
        });
        
    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to register user. Please try again" });
    }
}

const verifyEmail = async (req, res) => {
    const { token } = req.body;

    if (!token) {
        return res.status(400).json({
            message: "Verification token is required."
        });
    }

    try {
        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const user = await User.findOne({
            verificationToken: hashedToken,
            verificationTokenExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired verification link."
            });
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpires = undefined;

        await user.save();

        return res.json({
            message: "Email verified successfully. You can now log in.",
            user
        });

    } catch (err) {
        console.log(err.message);

        return res.status(500).json({
            message: "Unable to verify email. Please try again."
        });
    }
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400)
        .json({ message: "Missing field(s)" });

    const emailLower = _.toLower(email.trim());

    try {
        const user = await User.findOne({email: emailLower}).select("+password");
        if (!user) return res.status(401)
            .json({ message: "Invalid Credentials" });

        if (!user.isVerified) {
            // Generate a secure verification token
            const verificationToken = crypto
                .randomBytes(32)
                .toString('hex');

            // Hash the token before storing it
            const hashedToken = crypto
                .createHash('sha256')
                .update(verificationToken)
                .digest('hex');

            user.verificationToken = hashedToken;
            user.verificationTokenExpires = Date.now() + 15 * 60 * 1000;

            // Verification link
            const verificationUrl =
                `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;


            const emailLower = _.toLower(email);
            sendEmails(
                emailLower,
                "User Verification",
                verificationEmail(user.lastName, verificationUrl, verificationToken)
            );

            await user.save();

            return res.status(200).json({ 
                message: "Please check your email to verify your account",
                verificationToken
            });
        }
    
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(401)
            .json({ message: "Invalid Credentials" });
    
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        )
    
        return res.json({
            message: "Login successful",
            user: {
                "firstName": user.firstName,
                "lastName": user.lastName,
                "email": user.email,
                "role": user.role,
                "isVerified": user.isVerified,
                "_id": user._id,
                "createdAt": user.createdAt,
                "updatedAt": user.updatedAt
            },
            token
        });

    } catch (err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to log in. Please try again" });
    }
}

const forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) return res.status(404).json({ message: "No account found." });

        const passwordResetToken = crypto
            .randomBytes(32)
            .toString('hex');

        // Hash the token before storing it
        const hashedToken = crypto
            .createHash('sha256')
            .update(passwordResetToken)
            .digest('hex');

        
        user.verificationToken = hashedToken;
        user.verificationTokenExpires = Date.now() + 15 * 60 * 1000;

        await user.save();

        // Verification link
        const passwordResetUrl =
            `${process.env.FRONTEND_URL}/reset-password?token=${passwordResetToken}`;


        const emailLower = _.toLower(email);
        sendEmails(
            emailLower,
            "Reset Password",
            passwordResetEmail(user.lastName, passwordResetUrl, passwordResetToken)
        );

        return res.status(200).json({ 
            message: "Please check your email to reset your account",
            passwordResetToken,
            note: "I added password reset token because Render's free tier does not support emails." 
        });

    } catch (err){
        console.log(err.message);
        return res.status(500).json({ message: "Unable to initiate password reset" });
    }
}

const resetPassword = async (req, res) => {
    const { password1, password2, token } = req.body;
    if (!password1 || !password2 || !token) return res.status(400)
        .json({ message: "Missing Field(s)" });

    if (password1 !== password2) return res.status(400)
        .json({ message: "Password mismatch" });

    try {
        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const user = await User.findOne({
            verificationToken: hashedToken,
            verificationTokenExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired password-reset link."
            });
        }

        user.password = password1;
        user.verificationToken = undefined;
        user.verificationTokenExpires = undefined;

        await user.save();
        return res.json({
            message: "Password reset successful."
        });

    } catch (err) {
        console.log(err.message);

        return res.status(500).json({
            message: "Unable to verify email. Please try again."
        });
    }
}

const getUsers = async (req, res) => {
    try {
        const users = await User.find({});
        if (users.length === 0) return res.status(404)
            .json({ message: "No user found."});

        res.json({ users });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to retrieve users record. Please try again" });
    }
}

const getUserById = async (req, res) => {
    const id = req.params.id

    try {
        const user = await User.findById(id);
       
        if (!user) return res.status(404)
            .json({message: `User with ID: ${id} not found`});

        return res.json({ user });

    } catch(err) {
        console.log(err.message);
        return res.status(500).json({ message: "Unable to retrieve user record. Please try again" });
    }
}

module.exports = {
    createUser,
    verifyEmail,
    loginUser,
    forgotPassword,
    resetPassword,
    getUsers,
    getUserById
}