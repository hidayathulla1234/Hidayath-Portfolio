import React from 'react'
import "./Experience.css"

function Experience() {
  const experiences = [
    {
      role: "Research Intern",
      organization: "Indian Institute of Technology Tirupati (IIT Tirupati)",
      period: "Jan 2026 – Jun 2026",
      projectTitle: "Explainable Machine Learning for Crop Recommendation & Yield Prediction",
      highlights: [
        "Developed machine learning models for crop recommendation and crop yield prediction",
        "Worked with data processing workflows for machine learning model development and prediction generation",
        "Designed backend services for data processing, model deployment, and prediction generation",
        "Contributed to research involving explainable machine learning and data-driven decision-support systems"
      ]
    },
    {
      role: "Full-Stack Developer",
      organization: "MPulse Digi AI",
      period: "Feb 2025 – July 2025",
      projectTitle: "Full-Stack E-Learning Platform & Agora AI Video Classroom",
      highlights: [
        "Developed a full-stack e-learning platform using Node.js, Express, and MongoDB",
        "Expanded a basic HTML/CSS/JavaScript website into a full-stack application",
        "Built an Agora-based video classroom with interactive and lecture modes",
        "Added hand-raise queues, polls, and live captions to the classroom",
        "Enabled classroom session recording with AWS S3",
        "Integrated Gemini AI into the video classroom",
        "Implemented dual-mode video uploads in the LMS using Cloudinary",
        "Integrated Razorpay for payments, along with Firebase",
        "Supported deployment using Netlify and Render"
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="section-title-container">
        <h2>Work Experience</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">
          Hands-on engineering experience in machine learning research, full-stack systems, and enterprise AI.
        </p>
      </div>

      <div className="experience-container">
        {experiences.map((exp, idx) => (
          <div key={idx} className="experience-card">
            <div className="experience-header">
              <div className="role-company">
                <h3>{exp.role}</h3>
                <span className="company-badge">{exp.organization}</span>
              </div>
              <span className="period-badge">{exp.period}</span>
            </div>

            {exp.projectTitle && (
              <div className="experience-project">
                <strong>Key Focus / Project:</strong> {exp.projectTitle}
              </div>
            )}

            <ul className="experience-highlights">
              {exp.highlights.map((item, hIdx) => (
                <li key={hIdx}>
                  <span className="bullet">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
