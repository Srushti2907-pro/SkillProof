const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Project = require("../models/Project");
const Certificate = require("../models/Certificate");

// Get Public Student Portfolio
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
    .select("name course college about skills");
        if (!user) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const projects = await Project.find({ user: user._id });
        const certificates = await Certificate.find({ user: user._id });

        res.json({
            user,
            projects,
            certificates
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;