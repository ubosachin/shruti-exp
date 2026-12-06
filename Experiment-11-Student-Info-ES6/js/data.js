export const INITIAL_STUDENTS = [
  {
    id: "23SCSE1011712",
    name: "Shruti",
    branch: "CSE",
    section: "52",
    semester: 7,
    cgpa: 8.7,
    attendance: 91,
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "MongoDB"],
    email: "shruti0916choudhary@gmail.com"
  },
  {
    id: "23SCSE1011420",
    name: "Ananya Sharma",
    branch: "CSE",
    section: "52",
    semester: 7,
    cgpa: 8.6,
    attendance: 92,
    skills: ["JavaScript", "React", "Express", "PostgreSQL"],
    email: "ananya.sharma@galgotiasuniversity.edu.in"
  },
  {
    id: "23SCSE1010819",
    name: "Rohan Verma",
    branch: "AI & ML",
    section: "52",
    semester: 7,
    cgpa: 8.2,
    attendance: 88,
    skills: ["Python", "Scikit-learn", "FastAPI", "Docker"],
    email: "rohan.verma@galgotiasuniversity.edu.in"
  },
  {
    id: "23SCSE1011205",
    name: "Priya Nair",
    branch: "CSE",
    section: "51",
    semester: 7,
    cgpa: 7.9,
    attendance: 84,
    skills: ["React", "Node.js", "Tailwind CSS", "MongoDB"],
    email: "priya.nair@galgotiasuniversity.edu.in"
  },
  {
    id: "23SCSE1040118",
    name: "Aditya Kulkarni",
    branch: "Cyber Security",
    section: "52",
    semester: 7,
    cgpa: 7.5,
    attendance: 81,
    skills: ["Linux", "Node.js", "Networking", "SQL"],
    email: "aditya.k@galgotiasuniversity.edu.in"
  },
  {
    id: "23SCSE1020309",
    name: "Sneha Gupta",
    branch: "AI & ML",
    section: "52",
    semester: 7,
    cgpa: 8.9,
    attendance: 94,
    skills: ["Python", "Pandas", "React", "MongoDB"],
    email: "sneha.gupta@galgotiasuniversity.edu.in"
  }
];

export const fetchStudentDirectory = (records = INITIAL_STUDENTS, delayMs = 60) =>
  new Promise((resolve) => {
    setTimeout(() => resolve([...records]), delayMs);
  });
