export class Person {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  getContactLabel() {
    return `${this.name} (${this.email})`;
  }
}

export class Student extends Person {
  constructor({
    id,
    name,
    email,
    branch = "CSE",
    section = "52",
    semester = 7,
    cgpa = 7.0,
    attendance = 80,
    skills = []
  }) {
    super(name, email);
    this.id = id;
    this.branch = branch;
    this.section = section;
    this.semester = semester;
    this.cgpa = Number(cgpa);
    this.attendance = Number(attendance);
    this.skills = [...skills];
  }

  getStanding() {
    if (this.cgpa >= 8.5) return "Distinction";
    if (this.cgpa >= 7.0) return "First Class";
    return "Good Standing";
  }

  hasSkill(query) {
    return this.skills.some((skill) => skill.toLowerCase().includes(query.toLowerCase()));
  }

  addSkills(...newSkills) {
    const unique = new Set([...this.skills, ...newSkills.map((s) => s.trim()).filter(Boolean)]);
    this.skills = [...unique];
    return this.skills;
  }
}

export const computeBranchMap = (students = []) => {
  const grouped = new Map();
  for (const student of students) {
    const list = grouped.get(student.branch) ?? [];
    grouped.set(student.branch, [...list, student]);
  }
  const summary = new Map();
  for (const [branch, members] of grouped.entries()) {
    const avgCgpa = members.reduce((sum, s) => sum + s.cgpa, 0) / members.length;
    summary.set(branch, {
      count: members.length,
      avgCgpa: Number(avgCgpa.toFixed(2))
    });
  }
  return summary;
};
