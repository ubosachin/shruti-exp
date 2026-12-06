import React from "react";
import axios from "axios";
import { API_BASE, useAuth } from "../context/AuthContext";

const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const DocumentTable = ({ documents, onDeleted }) => {
  const { token } = useAuth();
  const handleDownload = async (doc) => {
    const response = await axios.get(`${API_BASE}/documents/${doc._id}/download`, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: "blob"
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", doc.originalName);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };
  const handleDelete = async (id) => {
    await axios.delete(`${API_BASE}/documents/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    onDeleted();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">Stored Documents ({documents.length})</h2>
      </div>
      {documents.length === 0 ? (
        <p className="p-6 text-sm text-slate-500">No documents uploaded yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-slate-600">Document</th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">Category</th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">Size</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {documents.map((doc) => (
                <tr key={doc._id}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{doc.title}</p>
                    <p className="text-xs text-slate-500">{doc.originalName}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-block rounded bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">{doc.category}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatBytes(doc.sizeBytes)}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button type="button" onClick={() => handleDownload(doc)} className="text-indigo-600 font-medium hover:underline">Download</button>
                    <button type="button" onClick={() => handleDelete(doc._id)} className="text-red-600 font-medium hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default DocumentTable;
