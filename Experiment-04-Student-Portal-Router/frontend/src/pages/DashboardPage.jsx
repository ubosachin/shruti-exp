import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Award, CheckCircle2, BookOpen, Clock, ArrowRight } from "lucide-react";
import { INITIAL_COURSES, useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { student } = useAuth();
  const totalCredits = INITIAL_COURSES.reduce((s, c) => s + c.credits, 0);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E121B] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-indigo-400">
              B.TECH CSE · SECTION {student?.section}
            </p>
            <h1 className="text-2xl font-bold mt-0.5">Welcome back, {student?.name}</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              {student?.program} · Admission No: <span className="font-mono text-slate-200">{student?.admissionNo}</span> · Section {student?.section}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Link to="/courses" className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500">
            Open Courses <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link to="/profile" className="rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-semibold">
            Profile
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E121B] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Current CGPA</p>
            <p className="text-2xl font-extrabold mt-1">{student?.cgpa} / 10</p>
            <p className="text-[11px] text-slate-500 mt-1">Semester {student?.semester} Cumulative</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
            <Award className="w-4 h-4" />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E121B] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Overall Attendance</p>
            <p className="text-2xl font-extrabold mt-1">{student?.attendance}</p>
            <p className="text-[11px] text-slate-500 mt-1">Above 75% Requirement</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E121B] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Active Courses</p>
            <p className="text-2xl font-extrabold mt-1">{INITIAL_COURSES.length}</p>
            <p className="text-[11px] text-slate-500 mt-1">{totalCredits} Registered Credits</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E121B] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Next Practical Viva</p>
            <p className="text-2xl font-extrabold mt-1">08 Dec</p>
            <p className="text-[11px] text-slate-500 mt-1">R1US701B · 02:30 PM</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E121B] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold">Semester VII Course &amp; Lab Status</h2>
          <Link to="/courses" className="text-xs font-semibold text-indigo-400 hover:underline">
            View All Syllabi
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs">
            <thead className="bg-slate-50 dark:bg-[#111521] text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Course</th>
                <th className="px-5 py-3 text-left font-semibold">Schedule</th>
                <th className="px-5 py-3 text-left font-semibold">Status</th>
                <th className="px-5 py-3 text-left font-semibold">Completion</th>
                <th className="px-5 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
              {INITIAL_COURSES.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                  <td className="px-5 py-3.5">
                    <span className="font-mono text-[11px] text-indigo-400 font-semibold">{course.code}</span>
                    <p className="font-semibold mt-0.5">{course.title}</p>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{course.schedule}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                      {course.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-mono font-semibold">{course.progress}%</td>
                  <td className="px-5 py-3.5 text-right">
                    <Link to={`/courses/${course.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:underline">
                      Inspect <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
