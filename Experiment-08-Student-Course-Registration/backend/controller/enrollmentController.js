const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const MAX_CREDITS = 24;

exports.getCourses = async (req, res) => {
  const courses = await Course.find().sort({ code: 1 });
  return res.status(200).json({ success: true, count: courses.length, data: courses });
};

exports.enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    if (!courseId) return res.status(400).json({ success: false, message: "courseId is required" });
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ success: false, message: "Course not found" });

    const duplicate = await Enrollment.findOne({ student: req.student.id, course: courseId });
    if (duplicate) return res.status(409).json({ success: false, message: "Already enrolled in this course" });

    const existingEnrollments = await Enrollment.find({ student: req.student.id }).populate("course", "credits");
    const currentCredits = existingEnrollments.reduce((sum, item) => sum + (item.course?.credits || 0), 0);
    if (currentCredits + course.credits > MAX_CREDITS) {
      return res.status(400).json({ success: false, message: `Credit limit exceeded (max ${MAX_CREDITS} credits allowed)` });
    }

    const updatedCourse = await Course.findOneAndUpdate(
      { _id: courseId, $expr: { $lt: ["$enrolledCount", "$capacity"] } },
      { $inc: { enrolledCount: 1 } },
      { new: true }
    );
    if (!updatedCourse) return res.status(400).json({ success: false, message: "No seats remaining in this course" });

    const enrollment = await Enrollment.create({ student: req.student.id, course: courseId });
    const populated = await enrollment.populate("course");
    return res.status(201).json({ success: true, message: `Enrolled in ${course.code}`, data: populated });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.student.id }).populate("course").sort({ enrolledAt: -1 });
    const totalCredits = enrollments.reduce((sum, item) => sum + (item.course?.credits || 0), 0);
    return res.status(200).json({ success: true, totalCredits, data: enrollments });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.dropCourse = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOneAndDelete({ _id: req.params.id, student: req.student.id });
    if (!enrollment) return res.status(404).json({ success: false, message: "Enrollment not found" });
    await Course.findByIdAndUpdate(enrollment.course, { $inc: { enrolledCount: -1 } });
    return res.status(200).json({ success: true, message: "Course dropped successfully" });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
