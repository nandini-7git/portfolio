import React from 'react';

function Timeline() {
  return (
    <div className="timeline">

      <div className="timeline-item left">
        <div className="timeline-content">
          <h2>About Me</h2>
          <p>
        Currently, I am a student at Mahindra University pursuing my B.Tech degree in Computer Science and Engineering.
        I'm passionate about exploring new ideas, building practical skills, and continuously learning through real-world experiences.
        I enjoy challenging myself, taking on new opportunities, and working towards creating meaningful impact through whatever I do.
          </p>
        </div>
      </div>

      <div className="timeline-item right">
        <div className="timeline-content">
          <h2>Skills</h2>
          <div className="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Python</span>
          </div>
        </div>
      </div>

      <div className="timeline-item left">
        <div className="timeline-content">
          <h2>Research Interests</h2>
          <ul>
            <li>Web Application Development & User Experience(UX) Design</li>
            <li>Data-Driven Web Solutions & Scalable Application Systems</li>
          </ul>
        </div>
      </div>

      <div className="timeline-item right">
        <div className="timeline-content">
          <h2>Project </h2>
          <h3>Event Management Platform</h3>
          <p>Built an Event Management Platform integrated with APIs to enable event creation, user registartion, 
            and real-time data handling for seamless event coordination.</p>
          <a
            href="https://github.com/nandini-7git/event-management-api"
            target="_blank"
            rel="noreferrer"
          >
            View Project
          </a>
        </div>
      </div>

    </div>
  );
}

export default Timeline;