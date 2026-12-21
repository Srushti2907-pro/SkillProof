
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Student Registration
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, course, college } = req.body;
        const normalizedEmail =
            typeof email === "string" ? email.trim().toLowerCase() : "";

        if (!name || !EMAIL_REGEX.test(normalizedEmail)) {
            return res.status(400).json({
                message: !name
                    ? "Please fill all required fields"
                    : "Please enter a valid email address"
            });
        }

        const hasStrongPassword =
            typeof password === "string" &&
            password.length >= 8 &&
            /[A-Za-z]/.test(password) &&
            /\d/.test(password);

        if (!hasStrongPassword) {
            return res.status(400).json({
                message: "Password must be at least 8 characters and include a letter and a number"
            });
        }

        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            course,
            college
        });

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Student Login
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const normalizedEmail =
            typeof email === "string" ? email.trim().toLowerCase() : "";
if (
    !EMAIL_REGEX.test(normalizedEmail) ||
    typeof password !== "string" ||
    password.length === 0
) {
    return res.status(400).json({
        message: "Invalid email or password"
    });
}
        if (!EMAIL_REGEX.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// Update Student Profile
exports.updateProfile = async (req, res) => {
    try {
        const { name, college, course, about } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { name, college, course, about },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Profile updated successfully!",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// Get Student Profile
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};