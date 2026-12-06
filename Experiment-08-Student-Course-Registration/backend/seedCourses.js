const Course = require("./models/Course");
module.exports = async () => {
  const count = await Course.countDocuments();
  if (count > 0) return;
  await Course.insertMany([
    { code: "R1UC702T", title: "Cloud & Network Security", credits: 3, instructor: "Dr. R. K. Verma", schedule: "Mon & Wed | 10:00 AM - 11:30 AM", capacity: 50 },
    { code: "R1UC705C", title: "Machine Learning & Data Mining", credits: 4, instructor: "Prof. S. Nair", schedule: "Mon & Fri | 01:30 PM - 03:00 PM", capacity: 45 },
    { code: "R1UC708E", title: "Database Management Systems", credits: 3, instructor: "Dr. A. Saxena", schedule: "Wed & Fri | 11:40 AM - 01:00 PM", capacity: 40 },
    { code: "R1UC709P", title: "Major Capstone Project I", credits: 4, instructor: "Department Panel", schedule: "Fri | 03:15 PM - 05:00 PM", capacity: 70 },
    { code: "R1US701B", title: "MERN Stack Development", credits: 4, instructor: "SCSE Faculty", schedule: "Tue & Thu | 02:30 PM - 04:10 PM", capacity: 60 }
  ]);
};
