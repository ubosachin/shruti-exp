import React from "react";

const Sidebar = ({ activeTab, onSelectTab, totalCourses, completedCount, isOpen }) => {
  const navItems = [
    { id: "overview", label: "Overview" },
    { id: "courses", label: "Course List" },
    { id: "profile", label: "Student Profile" }
  ];

  return (
    <aside className={`${isOpen ? "block" : "hidden"} lg:block w-56 shrink-0 bg-white border border-slate-200 rounded-xl p-4 h-fit space-y-4`}>
      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Navigation</p>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition ${
              activeTab === item.id
                ? "bg-indigo-600 text-white"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
        <div className="flex justify-between text-slate-600">
          <span>Total Courses</span>
          <strong className="text-slate-900">{totalCourses}</strong>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Completed</span>
          <strong className="text-emerald-600">{completedCount}</strong>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
