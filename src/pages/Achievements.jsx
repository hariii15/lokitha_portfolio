import React, { useEffect, useState } from 'react';

const achievements = [
    {
        name: 'DecodeX',
        img: '/ac1.jpeg',
        detail: 'Participated in the DecodeX 2026 Hackathon held at N. L. Dalmia Institute of Management Studies and Research, and secured a position among the Top 15 teams out of 4500+ participants. Progressed to the final stages by clearing the Quiz and Case Documentation & Presentation rounds, applying data analytics techniques and structured problem-solving approaches. Competed in the 24-hour Grand Finale hackathon, demonstrating strong teamwork, analytical thinking, and the ability to perform effectively under pressure.'
    },
    {
        name: 'LogicTrail - Virtual Treasure Hunt',
        img: '/ac2.jpeg',
        detail: 'Secured 2nd position in a technology-themed Virtual Treasure Hunt at Karpagam College of Engineering, an interactive competition involving multiple problem-solving rounds. The challenge required identifying and connecting concepts related to programming languages, machine learning, and core technical domains through a series of clues and logical hints. Demonstrated strong analytical thinking, quick reasoning, and technical awareness while progressing through levels under time constraints.'
    },
    {
        name: 'Achievement Name 3',
        img: '/ac3.jpeg',
        detail: ''
    },
    {
        name: 'SAP Hackfest',
        img: '/ac4.jpeg',
        detail: 'Selected as a Regional Finalist in the SAP Hackfest held at Sri Ramakrishna Engineering College, after being shortlisted at the college level for the regional round. Contributed to developing a product-oriented solution by applying design thinking, business strategy, and management concepts, emphasizing real-world impact beyond technology. Worked collaboratively in a team to ideate and pitch solutions, demonstrating strong problem-solving, teamwork, and entrepreneurial mindset.'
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
