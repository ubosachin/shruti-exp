import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { student, updateProfile } = useAuth();
  const [name, setName] = useState(student?.name || "");
  const [email, setEmail] = useState(student?.email || "");
  const [phone, setPhone] = useState(student?.phone || "");
  const [hostelBlock, setHostelBlock] = useState(student?.hostelBlock || "");

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, email, phone, hostelBlock });
  };

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Student Profile</h1>
        <p className="text-xs text-slate-400 mt-0.5">Manage academic contact and campus details for {student?.admissionNo}.</p>
      </div>
      <form onSubmit={handleSave} className="rounded-2xl border border-slate-800 bg-[#0E121B] p-6 space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-400 mb-1">Full Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Admission Number</label>
            <input value={student?.admissionNo || ""} disabled className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-slate-400" />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3 py-2 text-white" />
          </div>
        </div>
        <div>
          <label className="block text-slate-400 mb-1">Campus / Residence Info</label>
          <input value={hostelBlock} onChange={(e) => setHostelBlock(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-[#090B10] px-3 py-2 text-white" />
        </div>
        <button type="submit" className="rounded-xl bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-500">
          Save Profile Changes
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
