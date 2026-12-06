import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE, useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";

const CourseCatalogPage = () => {
  const { token } = useAuth();
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState(new Set());
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  const loadData = async () => {
    const [courseRes, myRes] = await Promise.all([
      axios.get(`${API_BASE}/courses`),
      axios.get(`${API_BASE}/enrollments/my`, { headers: { Authorization: `Bearer ${token}` } })
    ]);
    setCourses(courseRes.data.data || []);
    setEnrolledIds(new Set((myRes.data.data || []).map((item) => item.course?._id)));
  };

  useEffect(() => { loadData(); }, []);

  const handleEnroll = async (courseId) => {
    setBusy(true);
    setFeedback({ type: "", text: "" });
    try {
      const { data } = await axios.post(`${API_BASE}/enrollments`, { courseId }, { headers: { Authorization: `Bearer ${token}` } });
      setFeedback({ type: "success", text: data.message });
      await loadData();
    } catch (err) {
      setFeedback({ type: "error", text: err.response?.data?.message || "Enrollment failed" });
    } finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Available Semester Courses</h2>
          <p className="text-sm text-slate-500">Select courses up to a maximum limit of 24 credits.</p>
        </div>
        {feedback.text && (
          <div className={`rounded-lg border px-4 py-2.5 text-xs font-semibold ${feedback.type === "success" ? "bg-emerald-50 border-emerald-300 text-emerald-800" : "bg-red-50 border-red-300 text-red-800"}`}>
            {feedback.text}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses.map((c) => <CourseCard key={c._id} course={c} isEnrolled={enrolledIds.has(c._id)} onEnroll={handleEnroll} busy={busy} />)}
        </div>
      </main>
    </div>
  );
};
export default CourseCatalogPage;
