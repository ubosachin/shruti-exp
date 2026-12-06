import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export const ROLE_PRESETS = {
  STUDENT: {
    role: "STUDENT",
    title: "Student Portal",
    subtitle: "Primary Scholar",
    badge: "B.Tech CSE · Section 52",
    admissionNo: "23SCSE1011712",
    name: "Shruti",
    email: "shruti0916choudhary@gmail.com",
    phone: "9315568839",
    section: "52",
    semester: "VII",
    program: "B.Tech Computer Science and Engineering",
    hostelBlock: "Greater Noida Campus · Day Scholar",
    cgpa: "7.1",
    attendance: "88%",
    highlights: [
      "View live CGPA, attendance & Semester VII timetable",
      "Inspect syllabus modules and lab evaluation schedules",
      "Update personal academic & contact profile details"
    ]
  },
  COORDINATOR: {
    role: "COORDINATOR",
    title: "Lab Coordinator",
    subtitle: "Cohort Peer Lead",
    badge: "Lab Coordinator · Sec 52",
    admissionNo: "23SCSE1011420",
    name: "Ananya Sharma",
    email: "ananya.sharma@galgotiasuniversity.edu.in",
    phone: "+91-9811402210",
    section: "52",
    semester: "VII",
    program: "B.Tech Computer Science and Engineering",
    hostelBlock: "SCSE Block A · Room 304",
    cgpa: "8.6",
    attendance: "92%",
    highlights: [
      "Track practical viva exam slots across Section 52",
      "Monitor course completion progress and lab deadlines",
      "Coordinate cohort project demos and announcements"
    ]
  },
  ADVISOR: {
    role: "ADVISOR",
    title: "Faculty Mentor",
    subtitle: "Faculty Desk",
    badge: "Faculty Mentor · SCSE",
    admissionNo: "FAC-SCSE-052",
    name: "Dr. R. K. Verma",
    email: "mentor.sec52@galgotiasuniversity.edu.in",
    phone: "+91-120-4370000",
    section: "52",
    semester: "VII",
    program: "School of Computer Science & Engineering",
    hostelBlock: "Faculty Cabin B-204",
    cgpa: "N/A",
    attendance: "100%",
    highlights: [
      "Review registered course loads and attendance thresholds",
      "Verify capstone project milestones (CareerConnect)",
      "Inspect student academic records across Semester VII"
    ]
  }
};

export const INITIAL_COURSES = [
  {
    id: "R1US701B",
    code: "R1US701B",
    category: "Full-Stack",
    title: "MERN Stack Development",
    description: "End-to-end web engineering with HTML5 semantics, Flexbox/CSS Grid, Fetch API, React Router v6, REST APIs, JWT auth, Multer uploads, and cloud deployment.",
    credits: 4,
    instructor: "SCSE Lab Faculty",
    schedule: "Tue, 08/12/2026 | 02:30 PM - 04:10 PM",
    attendance: 92,
    progress: 96,
    status: "Practical Viva Ready",
    modules: ["HTML5 & CSS Grid", "Fetch API & ES6+", "React Router v6", "Express & MongoDB", "JWT & Cloud Deployment"]
  },
  {
    id: "R1UC702T",
    code: "R1UC702T",
    category: "Security & Cloud",
    title: "Cloud & Network Security",
    description: "Application authentication, encryption, hashing, CIA triad principles, TLS/HTTPS hardening, CORS policies, and cloud security architecture.",
    credits: 3,
    instructor: "Dr. R. K. Verma",
    schedule: "Mon & Wed | 10:00 AM - 11:30 AM",
    attendance: 88,
    progress: 86,
    status: "Active",
    modules: ["Cryptography Basics", "TLS/HTTPS Hardening", "IAM & RBAC", "Cloud Security Audits"]
  },
  {
    id: "R1UC705C",
    code: "R1UC705C",
    category: "AI & ML",
    title: "Machine Learning & Data Mining",
    description: "Supervised learning, feature extraction, recommendation engines with Pandas/NumPy/Scikit-learn, and model evaluation metrics.",
    credits: 4,
    instructor: "Prof. S. Nair",
    schedule: "Mon & Fri | 01:30 PM - 03:00 PM",
    attendance: 86,
    progress: 90,
    status: "Active",
    modules: ["Regression & Classification", "Clustering", "Feature Engineering", "Model Evaluation"]
  },
  {
    id: "R1UC708E",
    code: "R1UC708E",
    category: "Databases",
    title: "Database Management Systems",
    description: "Relational schema design in MySQL, JDBC/DAO patterns, query optimization, indexing, and NoSQL document modeling with MongoDB Atlas.",
    credits: 3,
    instructor: "Dr. A. Saxena",
    schedule: "Wed & Fri | 11:40 AM - 01:00 PM",
    attendance: 85,
    progress: 82,
    status: "Active",
    modules: ["ER Modeling & Normalization", "SQL & Indexing", "Transactions & ACID", "NoSQL & MongoDB"]
  },
  {
    id: "R1UC709P",
    code: "R1UC709P",
    category: "Capstone",
    title: "Major Capstone Project I (CareerConnect)",
    description: "Full-stack career mentorship and placement portal built using React, Node.js, Express, and MongoDB.",
    credits: 4,
    instructor: "Project Guide",
    schedule: "Fri | 03:15 PM - 05:00 PM",
    attendance: 91,
    progress: 88,
    status: "In Review",
    modules: ["SRS & Architecture", "API Implementation", "Frontend Integration", "Final Viva Demo"]
  }
];

export const AuthProvider = ({ children }) => {
  const [student, setStudent] = useState(null);
  const [isDark, setIsDark] = useState(true);
  const [language, setLanguage] = useState("EN");
  const [toast, setToast] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const loginWithRole = (roleKey, customIdentifier) => {
    const preset = ROLE_PRESETS[roleKey] || ROLE_PRESETS.STUDENT;
    const next = { ...preset };
    if (customIdentifier && customIdentifier !== preset.admissionNo && customIdentifier !== preset.email) {
      next.admissionNo = customIdentifier;
    }
    setStudent(next);
    showToast(`Signed in as ${next.name} (${next.role})`);
  };

  const registerStudent = ({ name, admissionNo, email, section }) => {
    const next = {
      ...ROLE_PRESETS.STUDENT,
      name: name.trim(),
      admissionNo: admissionNo.trim(),
      email: email.trim(),
      section: section.trim() || "52"
    };
    setStudent(next);
    showToast(`Registered & signed in as ${next.name}`);
  };

  const updateProfile = (updates) => {
    setStudent((prev) => ({ ...prev, ...updates }));
    showToast("Profile updated successfully");
  };

  const logout = () => setStudent(null);

  return (
    <AuthContext.Provider
      value={{
        student,
        isDark,
        setIsDark,
        language,
        setLanguage,
        toast,
        loginWithRole,
        registerStudent,
        updateProfile,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
