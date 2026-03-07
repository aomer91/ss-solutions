import React from 'react';
import './Testimonials.css';

export default function Testimonials() {
    const reviews = [
        {
            name: 'John Smith',
            role: 'Project Manager',
            company: 'Chevron Traffic Management',
            text: 'SS Solutions provided qualified staff at short notice and kept the site moving without compromising standards. <mark>Their operatives integrated quickly and worked professionally.</mark>'
        },
        {
            name: 'Sarah Williams',
            role: 'Safety Officer',
            company: 'Kier',
            text: 'Professional, compliant, and reliable. <mark>Exactly what we needed for a live operational environment</mark> where safety is non-negotiable.'
        },
        {
            name: 'Operations Lead',
            role: 'Regional Contractor',
            company: 'Infrastructure Partner',
            text: '<mark>Fast response, qualified people</mark>, and clear communication throughout the deployment of our smart motorway scheme.'
        },
        {
            name: 'Project Director',
            role: 'Site Lead',
            company: 'National Grid',
            text: 'A dependable partner for TTM labour. <mark>The quality of personnel is consistently high</mark> even on emergency call-outs.'
        }
    ];

    return (
        <section className="section testimonials-section">
            <div className="container">
                <div className="testimonials-header">
                    <h2 className="world-class-heading">
                        <span className="heading-block">WORLD-CLASS</span>
                        <span className="heading-main">CLIENT FEEDBACK</span>
                    </h2>
                    <p className="section-subtitle">
                        Don't just take our word for it. Our teams get consistent praise for safety and reliability.
                    </p>
                </div>

                <div className="testimonials-marquee">
                    <div className="marquee-track">
                        {[...reviews, ...reviews].map((rev, index) => (
                            <article key={index} className="testimonial-card-v2">
                                <p className="t-text-v2" dangerouslySetInnerHTML={{ __html: rev.text }}></p>
                                <div className="t-footer-v2">
                                    <div className="t-avatar">
                                        {rev.name.charAt(0)}
                                    </div>
                                    <div className="t-meta">
                                        <strong className="t-name-v2">{rev.name}</strong>
                                        <span className="t-details-v2">{rev.role}, {rev.company}</span>
                                    </div>
                                </div>
                                <div className="t-stars">★★★★★</div>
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
                            <span className="stat-label">Avg. Response Time</span>
                        </div>
                    </div>
                    <div className="trust-action">
                        <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn-trust">
                            Book Qualified Labour Today
                            <span className="btn-arrow">↗</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
