import React from 'react'
import './About.css';
const About = () => {
  return (
    <div id='about' className="about">
      <div className="about-title">
        <h1>About Me</h1>
      </div>
      <div className="about-section">
        <div className="about-left">
          <img src="/picture.png" alt="Profile" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>I’m a passionate Full Stack Developer  who loves creating interactive, responsive, and user-friendly web applications. With a strong interest in both design and functionality, I enjoy building projects that not only look great but also deliver seamless user experiences.</p>
            <p>I work with both frontend and backend technologies such as <strong>HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB </strong> to bring creative ideas to life and craft impactful solutions.</p>
            <p>I’m always eager to learn and grow, and I look forward to connecting with like-minded professionals in the tech community!</p> 
          </div>
        </div>
      </div>
    </div>
  )
}

export default About