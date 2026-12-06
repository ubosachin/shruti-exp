import React from "react";

const CourseList = ({ courses, statusFilter, onStatusChange }) => {
  const tabs = ["All", "Active", "Completed"];

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900">Enrolled Courses</h3>
          <p className="text-xs text-slate-500">Showing {courses.length} subject(s)</p>
        </div>
        <div className="flex gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onStatusChange(tab)}
              className={`rounded-md px-3 py-1 text-xs font-semibold border ${
                statusFilter === tab
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {courses.map((course) => (
          <article key={course.code} className="rounded-lg border border-slate-200 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-indigo-600">{course.code}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  course.status === "Completed"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {course.status}
              </span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">{course.name}</h4>
              <p className="text-xs text-slate-500">{course.faculty} | {course.credits} Credits</p>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-slate-600 mb-1">
                <span>Progress</span>
                <span className="font-semibold">{course.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${course.progress}%` }} />
              </div>
            </div>
            <p className="text-[11px] text-slate-500">Next: {course.nextMilestone}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CourseList;
