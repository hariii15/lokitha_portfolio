import React from 'react';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <div className="about-image">
          <img src="/IMG_6848.JPG.jpeg" alt="Lokitha" />
        </div>
        <div className="about-text">
          <span className="about-kicker">GET TO KNOW ME</span>
          <h2>About Me</h2>
          <p>Hello! I'm Lokitha, a passionate and versatile developer with expertise across multiple domains.</p>
          <p>
            From crafting responsive front-end interfaces with React and Tailwind CSS to building robust back-end
            systems with Node.js and SQL databases, I thrive in full-stack environments.
          </p>
          <p>
            My passion extends to AI and Machine Learning, where I apply Python and data science techniques to create
            intelligent, real-world solutions.
          </p>
          <div className="about-tags" aria-label="Core focus areas">
            <span>Full-Stack Development</span>
            <span>UI Engineering</span>
            <span>AI & Data Science</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
