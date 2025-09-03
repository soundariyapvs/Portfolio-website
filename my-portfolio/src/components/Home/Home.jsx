import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div id="home" className="home">
      <img className="profile-style" src="/picture.png" alt="profile picture" />
      <h1>
        <span className="span-h1-txt">Hi, I'm Soundariya</span>
      </h1>
      <p className="home-desc">
        I'm a passionate <strong>Full Stack Developer</strong> who loves building
        dynamic and user-friendly web applications. I enjoy working with both
        frontend and backend technologies to bring ideas to life.
      </p>
      <div className="home-action">
        <a
          href="/Resume.pdf"  // Path to your resume file
          target="_blank"     // Opens in a new tab
          rel="noopener noreferrer"
          className="resume-action"
        >
          My Resume
        </a>
      </div>
    </div>
  );
};

export default Home;

