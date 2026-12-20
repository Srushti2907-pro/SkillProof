
const express = require("express");
const router = express.Router();

const Project = require("../models/Project");
const protect = require("../middleware/authMiddleware");

// Add a project
router.post("/", protect, async (req, res) => {
    try {
        const { title, description, technologies, githubLink } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const project = await Project.create({
            title,
            description,
            technologies,
            githubLink,
            user: req.user.id
        });

        res.status(201).json({
            message: "Project added successfully",
            project
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// View all projects of logged-in student
router.get("/", protect, async (req, res) => {
    try {
        const projects = await Project.find({
            user: req.user.id
        });

        res.json({ projects });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a project
router.delete("/:id", protect, async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.json({ message: "Project deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
