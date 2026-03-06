import React from 'react';
import './Testimonials.css';

export default function Testimonials() {
    const reviews = [
        {
            name: "John Smith",
            role: "Project Manager",
            company: "Chevron",
            project: "Motorway Maintenance",
            text: "SS Solutions provided top-tier staff on short notice. Their operatives were fully qualified and integrated seamlessly with our on-site team."
        },
        {
            name: "Sarah Williams",
            role: "Safety Officer",
            company: "Kier",
            project: "Smart Motorway Scheme",
            text: "Professional, compliant, and reliable. Exactly what we needed for our site. Their commitment to safety standards is evident in every operative."
        }
    ];

    return (
        <section className="section bg-white">
            <div className="container">
                <div className="testimonials-header">
                    <span className="eyebrow">Industry Trust</span>
                    <h2 className="section-heading">Client Feedback</h2>
                </div>

                <div className="testimonials-grid">
                    {reviews.map((rev, index) => (
                        <div key={index} className="testimonial-card">
                            <div className="quote-icon">“</div>
                            <p className="t-text">{rev.text}</p>
                            <div className="t-footer">
                                <div className="t-author">
                                    <strong className="t-name">{rev.name}</strong>
                                    <span className="t-details">{rev.role}</span>
                                    <span className="t-project">Project: {rev.project}</span>
                                </div>
                                <div className="t-company">
                                    {rev.company}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
