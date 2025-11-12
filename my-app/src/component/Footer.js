import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import "../App.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* 🧠 About */}
        <div className="footer-section">
          <h3>About Me</h3>
          <p>HTML | React | Java | MySQL</p>
        </div>

        {/* 🔗 Links */}
        <div className="footer-section">
          <h3>Links</h3>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* 🌐 Social Icons */}
        <div className="footer-section">
          <h3>Follow Me</h3>
          <div className="footer-social">
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 <span className="highlight">Neha</span> — All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;
