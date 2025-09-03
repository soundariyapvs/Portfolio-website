import React from 'react'
import './Projects.css';

const Projects = () => {
  return (
    <div id = 'projects' className='project'>
      <div className='project-title'>
        <h1>My Projects</h1>
      </div>
      {/* One grid container for all projects */}
      <div className='project-grid'>
        
        <div className='project-card'>
          <img className='project-image' src="/project1.png" alt="project image" />
          <div className='project-info'>
            <h2>Smart agriculture assistant</h2>
            <p>
              This project helps farmers predict crop yields and provides weather-based tips. 
              It tracks market prices to guide smart decisions and monitors farming expenses for cost control. 
              By combining these insights, it improves overall farm management.
            </p>
          </div>
        </div>

        <div className='project-card'>
          <img className='project-image' src="/project2.png" alt="project image" />
          <div className='project-info'>
            <h2>proj innum yosikkala</h2>
            <p>
              theriyala ana oru nalla project ready panniduven
            </p>
          </div>
        </div>

        {/* you can add more project-cards here */}

      </div>
    </div>
  )
}

export default Projects
