
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    updateProfile,
    getProfile
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/profile", require("../middleware/authMiddleware"), updateProfile);
router.get("/profile", require("../middleware/authMiddleware"), getProfile);
module.exports = router;
