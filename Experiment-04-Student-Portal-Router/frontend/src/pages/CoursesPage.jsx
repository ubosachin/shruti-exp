import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Search, ArrowRight } from "lucide-react";
import { INITIAL_COURSES } from "../context/AuthContext";

const CoursesPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "Full-Stack", "Security & Cloud", "AI & ML", "Databases", "Capstone"];

  const filtered = INITIAL_COURSES.filter((c) => {
    const matchCat = category === "All" || c.category === category;
    const q = search.trim().toLowerCase();
    const matchQ = !q || c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Registered Courses</h1>
          <p className="text-xs text-slate-400 mt-0.5">Semester VII curriculum subjects and lab progress tracker.</p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by code or title..."
            className="rounded-xl border border-slate-700 bg-[#0E121B] pl-9 pr-4 py-2 text-xs text-white w-64"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${
              category === cat
                ? "bg-indigo-600 border-indigo-500 text-white"
                : "border-slate-800 bg-[#0E121B] text-slate-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((course) => (
          <article key={course.id} className="rounded-2xl border border-slate-800 bg-[#0E121B] p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 text-[11px] font-mono text-indigo-300">
                <BookOpen className="w-3 h-3" /> {course.code}
              </span>
              <span className="text-xs text-slate-400 font-mono">{course.credits} Credits · {course.attendance}% Att.</span>
            </div>
            <div>
              <h3 className="text-base font-bold">{course.title}</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{course.description}</p>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Syllabus Progress</span>
                <span className="font-mono text-slate-200">{course.progress}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${course.progress}%` }} />
              </div>
            </div>
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-400">{course.schedule}</span>
              <Link to={`/courses/${course.id}`} className="inline-flex items-center gap-1 font-semibold text-indigo-400 hover:underline">
                Open Details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;
