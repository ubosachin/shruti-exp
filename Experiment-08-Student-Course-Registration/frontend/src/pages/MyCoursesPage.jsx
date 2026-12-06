import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE, useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const MyCoursesPage = () => {
  const { token } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [totalCredits, setTotalCredits] = useState(0);

  const loadMyCourses = async () => {
    const { data } = await axios.get(`${API_BASE}/enrollments/my`, { headers: { Authorization: `Bearer ${token}` } });
    setEnrollments(data.data || []);
    setTotalCredits(data.totalCredits || 0);
  };

  useEffect(() => { loadMyCourses(); }, []);

  const handleDrop = async (id) => {
    await axios.delete(`${API_BASE}/enrollments/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    await loadMyCourses();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-5">
        <div className="bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">My Registered Courses</h2>
            <p className="text-xs text-slate-500">Enrolled count: {enrollments.length}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Total Credits</p>
            <p className="text-2xl font-bold text-indigo-700">{totalCredits} / 24</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          {enrollments.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">You have not enrolled in any courses yet.</p>
          ) : (
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">Course</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">Instructor</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">Schedule</th>
                  <th className="px-4 py-3 text-left font-medium text-slate-600">Credits</th>
                  <th className="px-4 py-3 text-right font-medium text-slate-600">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {enrollments.map((item) => (
                  <tr key={item._id}>
                    <td className="px-4 py-3 font-medium text-slate-900">{item.course?.code} &mdash; {item.course?.title}</td>
                    <td className="px-4 py-3 text-slate-600">{item.course?.instructor}</td>
                    <td className="px-4 py-3 text-slate-600">{item.course?.schedule}</td>
                    <td className="px-4 py-3 text-slate-700">{item.course?.credits}</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" onClick={() => handleDrop(item._id)} className="text-red-600 font-medium hover:underline">Drop Course</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
};
export default MyCoursesPage;
