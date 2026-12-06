import React, { useEffect, useState } from "react";
import api from "../services/api";

const AdminDashboardPage = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", isbn: "", category: "Systems", totalCopies: 3 });
  const [feedback, setFeedback] = useState("");

  const loadBooks = async () => {
    const { data } = await api.get("/books");
    setBooks(data.data || []);
  };
  useEffect(() => { loadBooks(); }, []);

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/books", form);
      setFeedback(data.message);
      setForm({ title: "", author: "", isbn: "", category: "Systems", totalCopies: 3 });
      await loadBooks();
    } catch (err) {
      setFeedback(err.response?.data?.message || "Failed to add book");
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/books/${id}`);
    await loadBooks();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form onSubmit={handleAddBook} className="bg-white border border-slate-200 rounded-lg p-5 space-y-3.5 h-fit">
        <h2 className="text-base font-bold text-slate-900">Add New Book</h2>
        {feedback && <p className="text-xs font-semibold text-indigo-700">{feedback}</p>}
        <input type="text" placeholder="Book Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
        <input type="text" placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
        <input type="text" placeholder="ISBN" value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
        <div className="grid grid-cols-2 gap-2">
          <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
          <input type="number" min="1" value={form.totalCopies} onChange={(e) => setForm({ ...form, totalCopies: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" required />
        </div>
        <button type="submit" className="w-full rounded-md bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-500">Save Book</button>
      </form>
      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">Manage Catalog ({books.length})</h3>
        </div>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-2.5 text-left font-medium text-slate-600">Title</th>
              <th className="px-4 py-2.5 text-left font-medium text-slate-600">Copies</th>
              <th className="px-4 py-2.5 text-right font-medium text-slate-600">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {books.map((book) => (
              <tr key={book._id}>
                <td className="px-4 py-2.5">
                  <p className="font-medium text-slate-900">{book.title}</p>
                  <p className="text-xs text-slate-500">{book.author} | {book.isbn}</p>
                </td>
                <td className="px-4 py-2.5 text-slate-700">{book.availableCopies} / {book.totalCopies}</td>
                <td className="px-4 py-2.5 text-right">
                  <button type="button" onClick={() => handleDelete(book._id)} className="text-red-600 font-medium hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default AdminDashboardPage;
