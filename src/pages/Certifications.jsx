import React, { useEffect, useState } from 'react';

const certifications = [
  {
    name: 'Mastering Data Structures & Algorithms using C and C++ (Udemy)',
    img: '/ce1.jpeg',
    detail: 'Completed a 58.5-hour Udemy program by Abdul Bari covering core data structures, algorithm design, and C/C++ implementation techniques.'
  },
  {
    name: 'Machine Learning Techniques (Mind Luster)',
    img: '/ce2.jpeg',
    detail: 'Earned a course completion certificate in Machine Learning Techniques with foundational concepts in ML workflows and model understanding.'
  },
  {
    name: 'TIJER Research Publication Certificate',
    img: '/ce3.jpeg',
    detail: 'Recognized by TIJER for publication of the paper titled "Smart Garbage Collection System Using Street Cameras and Sensors" in Volume 11, Issue 11.'
  },
  {
    name: 'Learn JAVA Programming - Beginner to Master (Udemy)',
    img: '/ce4.jpeg',
    detail: 'Completed a 61.5-hour Udemy certification by Abdul Bari focused on Java programming fundamentals, OOP concepts, and practical coding exercises.'
  },
  {
    name: 'SQL Injection Attacks - Course Completion Validation',
    img: '/ce5.jpeg',
    detail: 'Completed a focused cybersecurity course on SQL Injection Attacks, covering common vulnerabilities and prevention awareness.'
  },
  {
    name: 'SAWIT.AI Learnathon - Generative AI Fundamentals',
    img: '/ce6.jpeg',
    detail: 'Received certificate of achievement for successfully completing the SAWIT.AI Learnathon program on Generative AI fundamentals.'
  },
  {
    name: 'The Complete 2024 Web Development Bootcamp (Udemy)',
    img: '/ce7.jpeg',
    detail: 'Completed a 61.5-hour full-stack web development bootcamp by Dr. Angela Yu, covering modern frontend and backend web technologies.'
  },
  {
    name: '100 Days of Code: The Complete Python Pro Bootcamp (Udemy)',
    img: '/ce8.jpeg',
    detail: 'Completed a 58.5-hour Python bootcamp by Dr. Angela Yu focused on practical projects, Python programming, and problem-solving skills.'
  },
];

const Certifications = () => {
  const [selectedCertification, setSelectedCertification] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedCertification(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="certifications-container">
      <h2>Certifications</h2>
      <p className="section-subtitle">Professional credentials and learning milestones across development domains.</p>
      <div className="card-container">
        {certifications.map((cert, index) => (
          <button
            type="button"
            className="card achievement-card clickable-card"
            key={index}
            onClick={() => setSelectedCertification(cert)}
          >
            <img src={cert.img} alt={cert.name} />
            <h3>{cert.name}</h3>
            <p>{cert.detail}</p>
          </button>
        ))}
      </div>
      {selectedCertification && (
        <div className="modal-overlay" onClick={() => setSelectedCertification(null)}>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedCertification(null)}
              aria-label="Close modal"
            >
              ×
            </button>
            <img src={selectedCertification.img} alt={selectedCertification.name} />
            <h3>{selectedCertification.name}</h3>
            <p>{selectedCertification.detail}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Certifications;
