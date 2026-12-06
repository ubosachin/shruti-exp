import React, { useEffect, useState } from "react";
import api from "../services/api";
import BookCard from "../components/BookCard";

const CatalogPage = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const loadBooks = async () => {
    const { data } = await api.get("/books", { params: { search, category } });
    setBooks(data.data || []);
  };
  useEffect(() => { loadBooks(); }, [search, category]);

  const handleIssue = async (bookId) => {
    setBusy(true);
    setMessage({ type: "", text: "" });
    try {
      const { data } = await api.post("/borrow/issue", { bookId });
      setMessage({ type: "success", text: data.message });
      await loadBooks();
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Could not issue book" });
    } finally { setBusy(false); }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Library Book Catalog</h2>
          <p className="text-sm text-slate-500">Search textbooks and issue available copies.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title, author, or ISBN..." className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm w-64" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm">
            <option value="All">All Categories</option>
            <option value="Systems">Systems</option>
            <option value="Web Development">Web Development</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="AI & ML">AI &amp; ML</option>
          </select>
        </div>
      </div>
      {message.text && (
        <div className={`rounded-lg border px-4 py-2.5 text-xs font-semibold ${message.type === "success" ? "bg-emerald-50 border-emerald-300 text-emerald-800" : "bg-red-50 border-red-300 text-red-800"}`}>
          {message.text}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {books.map((book) => <BookCard key={book._id} book={book} onIssue={handleIssue} busy={busy} />)}
      </div>
    </div>
  );
};
export default CatalogPage;
