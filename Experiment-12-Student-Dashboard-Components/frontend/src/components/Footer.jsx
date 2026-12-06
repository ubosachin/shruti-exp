import React from "react";

const Footer = ({ studentName, admissionNo }) => {
  return (
    <footer className="bg-white border-t border-slate-200 px-6 py-3 text-center text-xs text-slate-500">
      Galgotias University &mdash; MERN Stack Development (R1US701B) | Experiment 12 | {studentName} ({admissionNo})
    </footer>
  );
};

export default Footer;
