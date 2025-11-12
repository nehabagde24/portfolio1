import React from "react";
import "../App.css";

function Education() {
  return (
    <section id="education" className="education-section">
      <h2 className="section-title">Education</h2>
      <p className="section-subtitle">My Academic Journey</p>

      <div className="education-grid">

        {/* 🎓 MCA */}
        <div className="education-card left">
          <div className="edu-header">
            <h3 className="edu-title">Master of Computer Applications (MCA)</h3>
            <span className="edu-duration">2024 - Present</span>
          </div>
          <p className="edu-institute">Wainganga College, Nagpur</p>
          <p className="edu-details">
            Currently pursuing MCA (2nd Year) focusing on advanced web technologies, 
            full-stack development, and software engineering concepts.
          </p>
        </div>

        {/* 🎓 Bachelor’s */}
        <div className="education-card right">
          <div className="edu-header">
            <h3 className="edu-title">
              Bachelor of Commerce in Computer Application
            </h3>
            <span className="edu-duration">2021 - 2024</span>
          </div>
          <p className="edu-institute">RTMNU University, J.M.P.C. Bhandara</p>
          <p className="edu-details">
            Learned web development, databases, and programming fundamentals.
          </p>
        </div>

        {/* 🎓 HSC */}
        <div className="education-card left">
          <div className="edu-header">
            <h3 className="edu-title">Higher Secondary (HSC)</h3>
            <span className="edu-duration">2019 - 2021</span>
          </div>
          <p className="edu-institute">Jijamata Vidyalay, Morgaon</p>
          <p className="edu-details">
            Specialized in Commerce stream with focus on computer applications.
          </p>
        </div>

        {/* 🎓 SSC */}
        <div className="education-card right">
          <div className="edu-header">
            <h3 className="edu-title">Secondary School (SSC)</h3>
            <span className="edu-duration">2014 - 2019</span>
          </div>
          <p className="edu-institute">Samarth Vidyalay, Lakhni</p>
          <p className="edu-details">
            Focused on mathematics, computer science, and logical reasoning.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Education;
