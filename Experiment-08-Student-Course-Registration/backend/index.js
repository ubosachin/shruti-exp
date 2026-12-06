const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDatabase = require("./config/database");
const seedCourses = require("./seedCourses");
const auth = require("./middleware/auth");
const studentController = require("./controller/studentController");
const enrollmentController = require("./controller/enrollmentController");

const app = express();
const PORT = process.env.PORT || 4008;
app.use(cors());
app.use(express.json());

app.post("/api/v1/students/register", studentController.registerStudent);
app.post("/api/v1/students/login", studentController.loginStudent);
app.get("/api/v1/courses", enrollmentController.getCourses);
app.post("/api/v1/enrollments", auth, enrollmentController.enrollCourse);
app.get("/api/v1/enrollments/my", auth, enrollmentController.getMyEnrollments);
app.delete("/api/v1/enrollments/:id", auth, enrollmentController.dropCourse);

if (require.main === module) {
  connectDatabase().then(async () => {
    await seedCourses();
    app.listen(PORT, () => console.log(`Course Registration API running on port ${PORT}`));
  });
}
module.exports = app;
