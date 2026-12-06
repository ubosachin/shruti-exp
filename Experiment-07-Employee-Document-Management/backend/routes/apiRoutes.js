const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { upload } = require("../middleware/upload");
const authController = require("../controller/authController");
const documentController = require("../controller/documentController");

router.post("/auth/register", authController.register);
router.post("/auth/login", authController.login);

router.get("/documents", auth, documentController.getDocuments);
router.post("/documents/upload", auth, (req, res, next) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    return documentController.uploadDocument(req, res, next);
  });
});
router.get("/documents/:id/download", auth, documentController.downloadDocument);
router.delete("/documents/:id", auth, documentController.deleteDocument);

module.exports = router;
