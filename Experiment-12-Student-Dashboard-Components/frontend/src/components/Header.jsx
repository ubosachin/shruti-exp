import React from "react";

const Header = ({ studentName, searchQuery, onSearchChange, onToggleSidebar }) => {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="lg:hidden rounded-md border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700"
        >
          Menu
        </button>
        <div>
          <h1 className="text-base font-bold text-slate-900">Academic Student Dashboard</h1>
          <p className="text-xs text-slate-500">Galgotias University &mdash; School of CSE</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search courses by code or name..."
          className="w-64 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
        />
        <span className="rounded-lg bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-xs font-semibold text-indigo-700">
          {studentName}
        </span>
      </div>
    </header>
  );
};

export default Header;
