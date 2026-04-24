import React, { useEffect, useState } from 'react';

const internships = [
  {
    name: 'Lysa Solutions Internship (May 2025 - Aug 2025)',
    img: '/in1.jpg',
    detail: 'Internship completion certificate issued by Lysa Solutions.'
  },
  {
    name: 'MERN Industrial Training - G-Zoft Tech Solutions',
    img: '/in2.jpeg',
    detail: '15-day industrial training and internship on MERN technologies.'
  },
  {
    name: 'Full Stack Development MasterClass - NoviTech R&D',
    img: '/in3.jpeg',
    detail: '30-day full stack development masterclass completion certificate.'
  }
];

const Internship = () => {
  const [selectedInternship, setSelectedInternship] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedInternship(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="internship-container">
      <h2>Internship</h2>
      <p className="section-subtitle">Hands-on internship and industrial training experiences with certification.</p>
      <div className="card-container">
        {internships.map((item, index) => (
          <button
            type="button"
            className="card achievement-card clickable-card"
            key={index}
            onClick={() => setSelectedInternship(item)}
          >
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
          </button>
        ))}
      </div>

      {selectedInternship && (
        <div className="modal-overlay" onClick={() => setSelectedInternship(null)}>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedInternship(null)}
              aria-label="Close modal"
            >
              ×
            </button>
            <img src={selectedInternship.img} alt={selectedInternship.name} />
            <h3>{selectedInternship.name}</h3>
            <p>{selectedInternship.detail}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Internship;
