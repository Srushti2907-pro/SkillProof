
const express = require("express");
const router = express.Router();

const Certificate = require("../models/Certificate");
const protect = require("../middleware/authMiddleware");

// Add a certificate
router.post("/", protect, async (req, res) => {
    try {
        const { title, issuer, issueDate, credentialLink } = req.body;

        if (!title || !issuer) {
            return res.status(400).json({
                message: "Certificate title and issuer are required"
            });
        }

        const certificate = await Certificate.create({
            title,
            issuer,
            issueDate,
            credentialLink,
            user: req.user.id
        });

        res.status(201).json({
            message: "Certificate added successfully",
            certificate
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// View certificates
router.get("/", protect, async (req, res) => {
    try {
        const certificates = await Certificate.find({
            user: req.user.id
        });

        res.json({ certificates });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a certificate
router.delete("/:id", protect, async (req, res) => {
    try {
        const certificate = await Certificate.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!certificate) {
            return res.status(404).json({
                message: "Certificate not found"
            });
        }

        res.json({
            message: "Certificate deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
