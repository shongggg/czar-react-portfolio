import React from "react";
import "./css/Experience.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faServer,
  faPaintBrush,
} from "@fortawesome/free-solid-svg-icons";

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <h2>Skills</h2>

      <div className="skills-container">
        {/* FRONTEND */}
        <div className="skill-category">
          <FontAwesomeIcon icon={faCode} className="skill-icon" />
          <h3>Frontend</h3>
          <ul>
            <li>HTML / CSS</li>
            <li>React</li>
            <li>JavaScript</li>
          </ul>
        </div>

        {/* BACKEND */}
        <div className="skill-category">
          <FontAwesomeIcon icon={faServer} className="skill-icon" />
          <h3>Backend</h3>
          <ul>
            <li>PHP</li>
            <li>MySQL</li>
            <li>Laravel</li>
          </ul>
        </div>

        {/* CREATIVE TOOLS */}
        <div className="skill-category">
          <FontAwesomeIcon icon={faPaintBrush} className="skill-icon" />
          <h3>Creative Tools</h3>
          <ul>
            <li>Adobe Photoshop</li>
            <li>Adobe InDesign</li>
            <li>Adobe Illustrator</li>
            <li>Adobe After Effects</li>
            <li>Adobe Premiere Pro</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
