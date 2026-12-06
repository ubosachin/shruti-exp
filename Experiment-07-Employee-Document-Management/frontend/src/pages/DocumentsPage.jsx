import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE, useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import UploadForm from "../components/UploadForm";
import DocumentTable from "../components/DocumentTable";

const DocumentsPage = () => {
  const { token } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const fetchDocuments = async () => {
    try {
      const { data } = await axios.get(`${API_BASE}/documents`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { search, category }
      });
      setDocuments(data.data || []);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchDocuments(); }, [search, category]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1"><UploadForm onUploaded={fetchDocuments} /></div>
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-wrap gap-3">
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search document title or filename..." className="flex-1 min-w-[200px] rounded-md border border-slate-300 px-3 py-1.5 text-sm" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm">
              <option value="All">All Categories</option>
              <option value="Identity">Identity</option>
              <option value="Offer Letter">Offer Letter</option>
              <option value="Tax & Payroll">Tax &amp; Payroll</option>
              <option value="Certificate">Certificate</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <DocumentTable documents={documents} onDeleted={fetchDocuments} />
        </div>
      </main>
    </div>
  );
};
export default DocumentsPage;
