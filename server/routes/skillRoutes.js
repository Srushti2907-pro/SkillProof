
const express = require("express");
const router = express.Router();

const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

// Add a skill
router.post("/", protect, async (req, res) => {
    try {
        const { skill } = req.body;

        if (!skill || !skill.trim()) {
            return res.status(400).json({
                message: "Please enter a skill"
            });
        }

        const user = await User.findById(req.user.id);

        if (user.skills.includes(skill.trim())) {
            return res.status(400).json({
                message: "Skill already exists"
            });
        }

        user.skills.push(skill.trim());
        await user.save();

        res.status(201).json({
            message: "Skill added successfully",
            skills: user.skills
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// View skills
router.get("/", protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        res.json({ skills: user.skills });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a skill
router.delete("/:skill", protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        user.skills = user.skills.filter(
            skill => skill !== req.params.skill
        );

        await user.save();

        res.json({
            message: "Skill deleted successfully",
            skills: user.skills
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
