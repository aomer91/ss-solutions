import React from 'react';
import './Testimonials.css';

export default function Testimonials() {
    const reviews = [
        {
            name: 'Project Delivery Team',
            role: 'Traffic Management',
            company: 'Major Contractor',
            text: 'SS Solutions provided qualified labour at short notice and kept the site moving without compromising standards.'
        },
        {
            name: 'Regional Operations Lead',
            role: 'Events And Delivery',
            company: 'Event Partner',
            text: 'Professional, reliable, and easy to work with. Exactly what we needed for an event environment where timing and public safety were critical.'
        },
        {
            name: 'Site Lead',
            role: 'Live Works',
            company: 'Regional Contractor',
            text: 'Fast response, qualified people, and clear communication throughout the deployment of our scheme and reactive cover.'
        }
    ];

    return (
        <section className="section testimonials-section">
            <div className="container">
                <div className="testimonials-header">
                    <span className="eyebrow">Trusted To Deliver</span>
                    <h2 className="world-class-heading">Trusted for labour that turns up ready to work.</h2>
                    <p className="section-subtitle">
                        From contractors to event teams, clients value fast response, reliable communication, and operatives who fit the job first time.
                    </p>
                </div>

                <div className="testimonials-layout">
                    <article className="testimonial-feature">
                        <span className="testimonial-feature-tag">Client feedback</span>
                        <p className="testimonial-feature-text">
                            “Their operatives integrated quickly, communicated well on site, and kept standards high under pressure.”
                        </p>
                        <div className="testimonial-feature-meta">
                            <strong>Project Delivery Team</strong>
                            <span>Traffic Management Contractor</span>
                        </div>
                    </article>

                    <div className="testimonial-grid">
                        {reviews.map((rev) => (
                            <article key={rev.name} className="testimonial-card-v2">
                                <p className="t-text-v2">{rev.text}</p>
                                <div className="t-footer-v2">
                                    <div className="t-avatar">
                                        {rev.name.charAt(0)}
                                    </div>
                                    <div className="t-meta">
                                        <strong className="t-name-v2">{rev.name}</strong>
                                        <span className="t-details-v2">{rev.role}, {rev.company}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="testimonials-footer">
                    <div className="trust-stats">
                        <div className="stat-item">
                            <span className="stat-val">4.9 ★</span>
                            <span className="stat-label">Client Rating</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-val">90 mins</span>
                            <span className="stat-label">Average Response</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-val">UK Wide</span>
                            <span className="stat-label">Nationwide Cover</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
