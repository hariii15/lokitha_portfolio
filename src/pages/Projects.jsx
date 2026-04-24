import React from 'react';

const projects = [
  {
    name: 'Park_Robo - Parkinson’s Disease Detection System',
    img: '/park.jpeg',
    desc: 'Developed a hardware-based wearable sensing system using accelerometer data to analyze tremor amplitude, frequency, and vibration patterns in real time. Implemented an ML-assisted embedded solution with display and audio feedback for early Parkinson’s symptom screening.',
    tech: ['Embedded Systems', 'Machine Learning', 'Sensors', 'Real-Time Processing'],
    github: 'https://github.com/Lokitha-p/PARK_ROBO-Parkinson-Disease-Detection'
  },
  {
    name: 'FastAPI Knowledge Engine',
    desc: 'Developed an AI-powered knowledge management system using FastAPI and React that ingests technical documentation and provides intelligent Q&A capabilities through RAG. Implemented modular AI agents for document ingestion, summarization, FAQ generation, and context-aware question answering using LangChain and ChromaDB vector storage. Built a full-stack application with REST API endpoints, real-time document processing, and an interactive frontend for querying technical documentation.',
    tech: ['FastAPI', 'React', 'LangChain', 'ChromaDB', 'RAG', 'REST APIs'],
    github: 'https://github.com/Lokitha-p/fastapi-knowledge-assistant'
  },
  {
    name: 'GenAI-Powered Idea-to-Execution Assistant',
    desc: 'Designed a Generative AI system that converts raw user ideas into structured execution plans, including feature decomposition, workflow design, and prioritized actionable steps. Implemented NLP and text generation techniques to analyze user intent and deliver context-aware guidance. Deployed the solution as a full-stack web application, enabling users to efficiently transition from concept validation to implementation planning.',
    tech: ['Generative AI', 'NLP', 'Full-Stack Development', 'Planning Automation']
  },
  {
    name: 'AI-powered Smart Career Assistant',
    desc: 'Developed an AI-powered Smart Career Assistant that analyzes user skills, interests, and goals to recommend suitable career paths. Applied NLP techniques to process user inputs and generate personalized job suggestions and curated learning roadmaps. Built an intuitive, responsive interface and integrated intelligent recommendation logic using React, Node.js, and MongoDB to support informed career decision-making.',
    tech: ['React', 'Node.js', 'MongoDB', 'NLP', 'Recommendation Systems']
  },
];

const Projects = () => {
  return (
    <div className="projects-container">
      <h2>Projects</h2>
      <p className="section-subtitle">Selected work that reflects my front-end and full-stack development skills.</p>
      <div className="card-container">
        {projects.map((project, index) => (
          <div className="card project-card" key={index}>
            {project.img && <img src={project.img} alt={project.name} />}
            <h3 className="card-title">{project.name}</h3>
            <p className="card-desc">{project.desc}</p>
            <div className="tech-stack">
              {project.tech.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
            {project.github && (
              <a className="project-github-link" href={project.github} target="_blank" rel="noreferrer">
                View on GitHub
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
