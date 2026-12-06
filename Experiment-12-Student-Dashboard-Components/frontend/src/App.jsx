import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProfileCard from "./components/ProfileCard";
import CourseList from "./components/CourseList";
import Footer from "./components/Footer";
import { SEMESTER_COURSES, STUDENT_PROFILE } from "./data/studentData";

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredCourses = SEMESTER_COURSES.filter((course) => {
    const matchesStatus = statusFilter === "All" || course.status === statusFilter;
    const term = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !term ||
      course.name.toLowerCase().includes(term) ||
      course.code.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  const completedCount = SEMESTER_COURSES.filter((c) => c.status === "Completed").length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header
        studentName={STUDENT_PROFILE.name}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex gap-6">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          totalCourses={SEMESTER_COURSES.length}
          completedCount={completedCount}
          isOpen={sidebarOpen}
        />
        <main className="flex-1 space-y-5 min-w-0">
          {(activeTab === "overview" || activeTab === "profile") && (
            <ProfileCard profile={STUDENT_PROFILE} />
          )}
          {(activeTab === "overview" || activeTab === "courses") && (
            <CourseList
              courses={filteredCourses}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
            />
          )}
        </main>
      </div>
      <Footer studentName={STUDENT_PROFILE.name} admissionNo={STUDENT_PROFILE.admissionNo} />
    </div>
  );
}

export default App;
