import React from 'react';
import './Skills.css';

const Skills = () => {
  return (
    <section id ='skills' className="skills">
      <h1 className="skills-title">My Skills</h1>

      <div className="skills-grid">
        {/* Programming Languages */}
        <div className="skill-card">
          <i className="devicon-java-plain colored"></i>
          <p>Java</p>
        </div>
        <div className="skill-card">
          <i className="devicon-javascript-plain colored"></i>
          <p>JavaScript</p>
        </div>

        {/* Frontend */}
        <div className="skill-card">
          <i className="devicon-html5-plain colored"></i>
          <p>HTML</p>
        </div>
        <div className="skill-card">
          <i className="devicon-css3-plain colored"></i>
          <p>CSS</p>
        </div>
        <div className="skill-card">
          <i className="devicon-react-original colored"></i>
          <p>React.js</p>
        </div>

        {/* Backend */}
        <div className="skill-card">
          <i className="devicon-nodejs-plain colored"></i>
          <p>Node.js</p>
        </div>
        <div className="skill-card">
          <i className="devicon-express-original colored"></i>
          <p>Express.js</p>
        </div>

        {/* Database */}
        <div className="skill-card">
          <i className="devicon-mongodb-plain colored"></i>
          <p>MongoDB</p>
        </div>
        <div className="skill-card">
          <i className="devicon-mysql-plain colored"></i>
          <p>MySQL</p>
        </div>

        {/* Tools */}
        <div className="skill-card">
          <i className="devicon-git-plain colored"></i>
          <p>Git</p>
        </div>
        <div className="skill-card">
          <i className="devicon-github-original colored"></i>
          <p>GitHub</p>
        </div>
        <div className="skill-card">
          <i className="devicon-vscode-plain colored"></i>
          <p>VS Code</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;

