import React, { useEffect, useState } from 'react';

const achievements = [
    {
        name: 'DecodeX',
        img: '/ac1.jpeg',
        detail: 'participated in the decodex hackathon held at the dalmia institute of technology and management. and managed to come up as top 15 over 3000 teams'
    },
    {
        name: 'Achievement Name 2',
        img: '/ac2.jpeg',
        detail: ''
    },
    {
        name: 'Achievement Name 3',
        img: '/ac3.jpeg',
        detail: ''
    },
    {
        name: 'SAP Hackfest',
        img: '/ac4.jpeg',
        detail: 'regional finalist in the sap hackfest conducted in ramakrishna institute of technology.'
    },
];

const Achievements = () => {
    const [selectedAchievement, setSelectedAchievement] = useState(null);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedAchievement(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="achievements-container">
            <h2>Achievements</h2>
            <p className="section-subtitle">Milestones that reflect growth, consistency, and real project impact.</p>
            <div className="card-container">
                {achievements.map((ach, index) => (
                    <button
                        type="button"
                        className="card achievement-card clickable-card"
                        key={index}
                        onClick={() => setSelectedAchievement(ach)}
                    >
                        <img src={ach.img} alt={ach.name} />
                        <h3>{ach.name}</h3>
                        <p>{ach.detail}</p>
                    </button>
                ))}
            </div>
            {selectedAchievement && (
                <div className="modal-overlay" onClick={() => setSelectedAchievement(null)}>
                    <div className="modal-content" onClick={(event) => event.stopPropagation()}>
                        <button
                            type="button"
                            className="modal-close"
                            onClick={() => setSelectedAchievement(null)}
                            aria-label="Close modal"
                        >
                            ×
                        </button>
                        <img src={selectedAchievement.img} alt={selectedAchievement.name} />
                        <h3>{selectedAchievement.name}</h3>
                        <p>{selectedAchievement.detail}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Achievements;
