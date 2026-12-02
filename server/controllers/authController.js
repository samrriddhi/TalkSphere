const bcrypt = require("bcryptjs");
const User = require("../models/User");

const registerUser = async (req, res) => {
    try {
        const {
            name,
            username,
            email,
            password,
            nativeLanguage,
            learningLanguage
        } = req.body;

        // Check required fields
        if (
            !name ||
            !username ||
            !email ||
            !password ||
            !nativeLanguage ||
            !learningLanguage
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (![name,username,email,password,nativeLanguage,learningLanguage].every(v=>typeof v==="string" && v.trim()) || password.length<8 || Buffer.byteLength(password,"utf8")>72 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return res.status(400).json({message:"Valid email and password of at least 8 characters required"});
        if(!["French","Spanish"].includes(learningLanguage)) return res.status(400).json({message:"Choose French or Spanish"});
        // Check if username already exists
        const existingUsername = await User.findOne({ username:username.trim() });

        if (existingUsername) {
            return res.status(409).json({
                message: "Username already exists"
            });
        }

        // Check if email already exists
        const existingEmail = await User.findOne({ email: email.trim().toLowerCase() });

        if (existingEmail) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            name,
            username,
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            nativeLanguage,
            learningLanguage
        });

        res.status(201).json({
            message: "User registered successfully",
            token: jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"7d"}),
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
                nativeLanguage: user.nativeLanguage,
                learningLanguage: user.learningLanguage
            }
        });

    } catch (error) {
        if(error.code===11000) return res.status(409).json({message:"Email or username already exists"});
        console.error("Registration error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const jwt = require("jsonwebtoken");

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find user by email
        const user = await User.findOne({ email:email.trim().toLowerCase() });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare password with stored hash
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Create JWT
        const token = jwt.sign(
            {
                userId: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
                nativeLanguage: user.nativeLanguage,
                learningLanguage: user.learningLanguage,
                xp: user.xp,
                level: user.level,
                streak: user.streak,
                knownWords: user.knownWords,
                preferences: user.preferences
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};
module.exports = {
    registerUser,
    loginUser
};