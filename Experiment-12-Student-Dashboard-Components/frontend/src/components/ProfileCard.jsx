import React from "react";

const ProfileCard = ({ profile }) => {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center">
            {profile.initials}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{profile.name}</h2>
            <p className="text-xs text-slate-600">{profile.program} &mdash; Semester {profile.semester}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Admission No: {profile.admissionNo} | Section {profile.section} | {profile.email}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {profile.skills.map((skill) => (
            <span key={skill} className="rounded bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-center">
          <p className="text-[11px] text-slate-500">CGPA</p>
          <p className="text-lg font-extrabold text-indigo-700">{profile.cgpa}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-center">
          <p className="text-[11px] text-slate-500">Attendance</p>
          <p className="text-lg font-extrabold text-emerald-700">{profile.attendance}%</p>
        </div>
      </div>
    </section>
  );
};

export default ProfileCard;
