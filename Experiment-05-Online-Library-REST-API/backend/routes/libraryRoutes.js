const express = require("express");
const router = express.Router();
const bookController = require("../controller/bookController");
const memberController = require("../controller/memberController");
const borrowController = require("../controller/borrowController");

router.get("/books", bookController.getBooks);
router.get("/books/:id", bookController.getBookById);
router.post("/books", bookController.createBook);
router.put("/books/:id", bookController.updateBook);
router.delete("/books/:id", bookController.deleteBook);

router.get("/members", memberController.getMembers);
router.get("/members/:id", memberController.getMemberById);
router.post("/members", memberController.createMember);

router.get("/borrow", borrowController.getBorrowRecords);
router.post("/borrow/issue", borrowController.issueBook);
router.put("/borrow/return/:id", borrowController.returnBook);

module.exports = router;
