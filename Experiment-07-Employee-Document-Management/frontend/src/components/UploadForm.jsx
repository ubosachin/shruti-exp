import React, { useState } from "react";
import axios from "axios";
import { API_BASE, useAuth } from "../context/AuthContext";

const CATEGORIES = ["Certificate", "Offer Letter", "Identity", "Tax & Payroll", "Other"];

const UploadForm = ({ onUploaded }) => {
  const { token } = useAuth();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Certificate");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) return;
    setError("");
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("category", category);
      formData.append("file", file);
      await axios.post(`${API_BASE}/documents/upload`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTitle("");
      setFile(null);
      event.target.reset();
      onUploaded();
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
      <div>
        <h2 className="text-base font-bold text-slate-900">Upload Employee Document</h2>
        <p className="text-xs text-slate-500">Allowed types: PDF, DOCX, PNG, JPG (Max 5 MB)</p>
      </div>
      {error && <div className="rounded bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Document Title</label>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., EduSkills AICTE Internship Certificate" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" required />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
          {CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Select File</label>
        <input type="file" accept=".pdf,.docx,.png,.jpg,.jpeg" onChange={(e) => setFile(e.target.files[0] || null)} className="w-full text-sm text-slate-600 file:mr-3 file:rounded file:border-0 file:bg-indigo-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-indigo-700" required />
      </div>
      <button type="submit" disabled={submitting} className="w-full rounded-md bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
        {submitting ? "Uploading..." : "Upload Document"}
      </button>
    </form>
  );
};
export default UploadForm;
