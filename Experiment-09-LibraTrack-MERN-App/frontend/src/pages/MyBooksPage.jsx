import React, { useEffect, useState } from "react";
import api from "../services/api";

const MyBooksPage = () => {
  const [borrows, setBorrows] = useState([]);
  const loadBorrows = async () => {
    const { data } = await api.get("/borrow/my");
    setBorrows(data.data || []);
  };
  useEffect(() => { loadBorrows(); }, []);
  const handleReturn = async (borrowId) => {
    await api.put(`/borrow/return/${borrowId}`);
    await loadBorrows();
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">My Issued Books</h2>
        <p className="text-sm text-slate-500">Track active borrows and return books on time.</p>
      </div>
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        {borrows.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No borrow records found.</p>
        ) : (
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-slate-600">Book</th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">Due Date</th>
                <th className="px-4 py-3 text-left font-medium text-slate-600">Status</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {borrows.map((item) => (
                <tr key={item._id}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{item.book?.title}</p>
                    <p className="text-xs text-slate-500">{item.book?.author}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{new Date(item.dueDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded px-2 py-0.5 text-xs font-semibold ${item.status === "issued" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{item.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {item.status === "issued" && (
                      <button type="button" onClick={() => handleReturn(item._id)} className="text-indigo-600 font-medium hover:underline">Return Book</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
export default MyBooksPage;
