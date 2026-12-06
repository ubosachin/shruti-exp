const express = require("express");
const router = express.Router();
const authController = require("../controller/authController");
const { verifyToken, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/profile", verifyToken, authController.getProfile);
router.get("/admin", verifyToken, authorizeRoles("admin"), authController.getAdminStats);

module.exports = router;
