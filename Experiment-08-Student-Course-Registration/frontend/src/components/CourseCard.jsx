import React from "react";
const CourseCard = ({ course, isEnrolled, onEnroll, busy }) => {
  const seatsLeft = course.capacity - course.enrolledCount;
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-mono font-bold text-indigo-700">{course.code}</span>
          <span className="text-slate-500">{course.credits} Credits</span>
        </div>
        <h3 className="text-base font-bold text-slate-900">{course.title}</h3>
        <p className="text-xs text-slate-600 mt-1">Instructor: {course.instructor}</p>
        <p className="text-xs text-slate-500 mt-0.5">{course.schedule}</p>
      </div>
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs text-slate-600">Seats Left: <strong>{seatsLeft} / {course.capacity}</strong></span>
        {isEnrolled ? (
          <span className="rounded border border-emerald-500 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Enrolled</span>
        ) : (
          <button type="button" disabled={busy || seatsLeft <= 0} onClick={() => onEnroll(course._id)} className="rounded-md bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">
            Enroll
          </button>
        )}
      </div>
    </div>
  );
};
export default CourseCard;
