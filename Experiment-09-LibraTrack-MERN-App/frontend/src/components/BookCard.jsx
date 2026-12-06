import React from "react";
const BookCard = ({ book, onIssue, busy }) => (
  <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between space-y-4">
    <div>
      <div className="flex items-center justify-between text-xs mb-2">
        <span className="rounded bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">{book.category}</span>
        <span className="font-mono text-slate-400">ISBN {book.isbn}</span>
      </div>
      <h3 className="text-base font-bold text-slate-900">{book.title}</h3>
      <p className="text-xs text-slate-500 mt-0.5">by {book.author}</p>
    </div>
    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
      <span className="text-xs text-slate-600">Available: <strong>{book.availableCopies} / {book.totalCopies}</strong></span>
      <button type="button" disabled={busy || book.availableCopies < 1} onClick={() => onIssue(book._id)} className="rounded-md bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">
        Issue Book
      </button>
    </div>
  </div>
);
export default BookCard;
