import React from 'react';
import './Services.css';

export default function Services() {
    return (
        <section id="services" className="section bg-light-grey">
            <div className="container">

                <div className="services-header">
                    <span className="eyebrow">EXPERT SOLUTIONS</span>
                    <h2 className="section-heading">Solutions for Safe Operations</h2>
                    <p className="section-subtitle">
                        Fully qualified personnel and accredited safety services for the UK infrastructure sector.
                    </p>
                </div>

                <div className="services-grid">

                    <div className="service-card featured-service">
                        <div className="card-top">
                            <div className="icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            </div>
                            <span className="core-pill">Core Service</span>
                        </div>

                        <h3 className="card-title">Traffic Staffing</h3>
                        <p className="card-desc">Qualified Lantra and Streetworks operatives for nationwide deployment. Built on safety, reliability, and excellence.</p>

                        <ul className="card-bullets">
                            <li>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                <span>12A/B/C/D Qualified Personnel</span>
                            </li>
                            <li>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                <span>24/7 Rapid Response Unit</span>
                            </li>
                            <li>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                <span>Nationwide Support Network</span>
                            </li>
                        </ul>

                        <div className="card-action">
                            <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn btn-primary w-full text-center">Book Staff Today</a>
                        </div>
                    </div>

                    <div className="service-card secondary-service">
                        <div className="icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                        </div>
                        <h3 className="card-title">Accredited Training</h3>
                        <p className="card-desc">Industry-recognised courses to keep your workforce compliant and safe.</p>
                        <div className="card-action mt-auto">
                            <a href="https://sssolutionsltd.co.uk/training/" className="text-cta">Explore Training →</a>
                        </div>
                    </div>

                    <div className="service-card secondary-service">
                        <div className="icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="9" y1="3" x2="9" y2="21" /><path d="M13 8h5" /><path d="M13 12h5" /><path d="M13 16h5" /></svg>
                        </div>
                        <h3 className="card-title">D&amp;A Testing</h3>
                        <p className="card-desc">Professional site testing to maintain the highest safety standards.</p>
                        <div className="card-action mt-auto">
                            <a href="https://sssolutionsltd.co.uk/drug-alcohol-testing/" className="text-cta">Learn More →</a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
