import React from "react";
import "./css/Projects.css";

const Projects = () => {
  return (
    <section id="projects" className="education-section">
      <h2>Education</h2>

      <div className="timeline">
        {/* University */}
        <div className="timeline-item left">
          <div className="content">
            <h3>CEBU TECHNOLOGICAL UNIVERSITY - DANAO CAMPUS</h3>
            <p>Bachelor of Science in Information Technology</p>
          </div>
        </div>

        {/* High School */}
        <div className="timeline-item right">
          <div className="content">
            <h3>LILOAN NATIONAL HIGH SCHOOL EXTENSION DON BOSCO CAMPUS</h3>
            <p>K-12 Graduate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
