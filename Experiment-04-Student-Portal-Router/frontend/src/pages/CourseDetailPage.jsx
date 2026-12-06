import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { INITIAL_COURSES } from "../context/AuthContext";

const CourseDetailPage = () => {
  const { courseId } = useParams();
  const course = INITIAL_COURSES.find((c) => c.id === courseId) || INITIAL_COURSES[0];

  return (
    <div className="space-y-5">
      <Link to="/courses" className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Courses
      </Link>
      <div className="rounded-2xl border border-slate-800 bg-[#0E121B] p-6 space-y-4">
        <span className="font-mono text-xs text-indigo-400 font-semibold">{course.code} · {course.credits} Credits</span>
        <h1 className="text-2xl font-bold">{course.title}</h1>
        <p className="text-sm text-slate-400">{course.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="rounded-xl bg-[#121725] p-3"><span className="text-slate-400">Instructor</span><p className="font-semibold mt-1">{course.instructor}</p></div>
          <div className="rounded-xl bg-[#121725] p-3"><span className="text-slate-400">Schedule</span><p className="font-semibold mt-1">{course.schedule}</p></div>
          <div className="rounded-xl bg-[#121725] p-3"><span className="text-slate-400">Attendance</span><p className="font-semibold mt-1">{course.attendance}%</p></div>
        </div>
        <div className="pt-2">
          <h2 className="text-sm font-bold mb-2">Syllabus Modules</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            {course.modules.map((m) => (
              <li key={m} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> {m}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
