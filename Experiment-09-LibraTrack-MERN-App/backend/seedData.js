const bcrypt = require("bcryptjs");
const Book = require("./models/Book");
const User = require("./models/User");

module.exports = async () => {
  const adminExists = await User.findOne({ email: "librarian@galgotiasuniversity.edu.in" });
  if (!adminExists) {
    const hash = await bcrypt.hash("admin123", 10);
    await User.create({
      name: "Central Librarian",
      email: "librarian@galgotiasuniversity.edu.in",
      password: hash,
      role: "admin",
      admissionNo: "LIB001"
    });
  }
  const bookCount = await Book.countDocuments();
  if (bookCount === 0) {
    await Book.insertMany([
      { title: "Clean Architecture", author: "Robert C. Martin", isbn: "978-0134494166", category: "Software Engineering", totalCopies: 4, availableCopies: 4 },
      { title: "Deep Learning with Python", author: "Francois Chollet", isbn: "978-1617296864", category: "AI & ML", totalCopies: 5, availableCopies: 5 },
      { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", isbn: "978-1449373320", category: "Systems", totalCopies: 5, availableCopies: 5 },
      { title: "Eloquent JavaScript (4th Edition)", author: "Marijn Haverbeke", isbn: "978-1718504103", category: "Web Development", totalCopies: 8, availableCopies: 8 },
      { title: "Node.js Design Patterns", author: "Mario Casciaro", isbn: "978-1839214110", category: "Web Development", totalCopies: 6, availableCopies: 6 }
    ]);
  }
};
