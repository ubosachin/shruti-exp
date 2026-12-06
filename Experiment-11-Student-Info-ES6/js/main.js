import { fetchStudentDirectory } from "./data.js";
import { Student, computeBranchMap } from "./Student.js";

let students = [];

const analyticsBar = document.getElementById("analyticsBar");
const es6Console = document.getElementById("es6Console");
const studentGrid = document.getElementById("studentGrid");
const searchInput = document.getElementById("searchInput");
const branchFilter = document.getElementById("branchFilter");
const sortSelect = document.getElementById("sortSelect");
const addStudentForm = document.getElementById("addStudentForm");
const formFeedback = document.getElementById("formFeedback");

const getFilteredStudents = (
  list = students,
  { search = "", branch = "ALL", sortBy = "cgpa-desc" } = {}
) => {
  const term = search.trim().toLowerCase();
  const filtered = list.filter((student) => {
    const matchesBranch = branch === "ALL" || student.branch === branch;
    const matchesSearch =
      !term ||
      student.name.toLowerCase().includes(term) ||
      student.id.toLowerCase().includes(term) ||
      student.hasSkill(term);
    return matchesBranch && matchesSearch;
  });

  const sorted = [...filtered];
  if (sortBy === "cgpa-desc") {
    sorted.sort((a, b) => b.cgpa - a.cgpa);
  } else if (sortBy === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  return sorted;
};

const renderAnalytics = (list) => {
  const totalCount = list.length;
  const avgCgpa = totalCount
    ? (list.reduce((acc, s) => acc + s.cgpa, 0) / totalCount).toFixed(2)
    : "0.00";
  const uniqueSkills = new Set(list.flatMap(({ skills }) => skills));
  const branchStats = computeBranchMap(list);
  const [topStudent] = [...list].sort((a, b) => b.cgpa - a.cgpa);

  const branchBadges = [...branchStats.entries()]
    .map(([branch, info]) => `<span class="stat-pill">${branch}: ${info.count} (Avg ${info.avgCgpa})</span>`)
    .join("");

  analyticsBar.innerHTML = `
    <div class="summary-card"><span>Total Students</span><strong>${totalCount}</strong></div>
    <div class="summary-card"><span>Average CGPA</span><strong>${avgCgpa}</strong></div>
    <div class="summary-card"><span>Unique Skills (Set)</span><strong>${uniqueSkills.size}</strong></div>
    <div class="summary-card"><span>Top Performer</span><strong>${topStudent ? `${topStudent.name} (${topStudent.cgpa})` : "--"}</strong></div>
    <div class="branch-strip">${branchBadges}</div>
  `;

  es6Console.textContent = [
    `[ES6 Class Inheritance] ${topStudent ? topStudent.getContactLabel() : "--"} -> Standing: ${topStudent ? topStudent.getStanding() : "--"}`,
    `[Array Destructuring] Top record: id=${topStudent?.id}, section=${topStudent?.section}`,
    `[Map Summary] Branches tracked: ${[...branchStats.keys()].join(", ")}`,
    `[Set Deduplication] ${uniqueSkills.size} unique skills: ${[...uniqueSkills].slice(0, 8).join(", ")}`
  ].join("\n");
};

const renderCards = (list) => {
  if (!list.length) {
    studentGrid.innerHTML = `<p class="empty-msg">No student records match the current filter.</p>`;
    return;
  }

  studentGrid.innerHTML = list
    .map((student) => {
      const { id, name, branch, section, semester, cgpa, attendance, skills, email } = student;
      const skillMarkup = skills.map((skill) => `<li>${skill}</li>`).join("");
      return `
        <article class="student-card">
          <div class="card-top">
            <div>
              <h3>${name}</h3>
              <p class="adm-id">${id} | Section ${section}</p>
            </div>
            <span class="standing-badge">${student.getStanding()}</span>
          </div>
          <p class="meta-line">${branch} &mdash; Semester ${semester}</p>
          <div class="metrics-inline">
            <span>CGPA: <strong>${cgpa.toFixed(1)}</strong></span>
            <span>Attendance: <strong>${attendance}%</strong></span>
          </div>
          <p class="email-line">${email}</p>
          <ul class="skill-tags">${skillMarkup}</ul>
        </article>
      `;
    })
    .join("");
};

const populateBranchFilter = (list) => {
  const branches = [...new Set(list.map(({ branch }) => branch))];
  const currentValue = branchFilter.value || "ALL";
  branchFilter.innerHTML =
    `<option value="ALL">All Branches</option>` +
    branches.map((b) => `<option value="${b}">${b}</option>`).join("");
  branchFilter.value = branches.includes(currentValue) ? currentValue : "ALL";
};

const refreshView = () => {
  const visible = getFilteredStudents(students, {
    search: searchInput.value,
    branch: branchFilter.value,
    sortBy: sortSelect.value
  });
  renderAnalytics(students);
  renderCards(visible);
};

addStudentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = document.getElementById("newId").value.trim();
  const name = document.getElementById("newName").value.trim();
  const email = document.getElementById("newEmail").value.trim();
  const branch = document.getElementById("newBranch").value;
  const section = document.getElementById("newSection").value.trim() || "52";
  const cgpa = parseFloat(document.getElementById("newCgpa").value);
  const rawSkills = document.getElementById("newSkills").value;

  if (!id || !name || !email || Number.isNaN(cgpa)) {
    formFeedback.textContent = "Please fill in all required student fields.";
    formFeedback.className = "feedback error";
    return;
  }

  const entry = new Student({ id, name, email, branch, section, cgpa });
  entry.addSkills(...rawSkills.split(","));
  students = [entry, ...students];

  populateBranchFilter(students);
  refreshView();
  addStudentForm.reset();
  formFeedback.textContent = `Added ${entry.name} (${entry.id}) using ES6 Student class and spread update.`;
  formFeedback.className = "feedback success";
});

[searchInput, branchFilter, sortSelect].forEach((ctrl) =>
  ctrl.addEventListener("input", refreshView)
);

const init = async () => {
  const rawRecords = await fetchStudentDirectory();
  students = rawRecords.map((record) => new Student(record));
  populateBranchFilter(students);
  refreshView();
};

init();
