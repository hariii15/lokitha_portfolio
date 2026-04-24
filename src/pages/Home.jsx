import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      <h1>I'm Lokitha</h1>
      <p className="home-subtitle">
        I&apos;m a web development enthusiast building clean, responsive, and impactful digital experiences.
      </p>
      <Link to="/about" className="btn home-btn">Know more about me</Link>
    </div>
  );
};

export default Home;
