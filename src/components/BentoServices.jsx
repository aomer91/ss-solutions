import React from 'react';
import './BentoServices.css';
import staffingImg from '../assets/services/staffing.jpg';
import teamImg from '../assets/services/team.jpg';

/*
  CRO PURPOSE: The "Interest" phase of the funnel.
  Each card explains WHAT you do + WHY it matters to the client.
  Benefit-led copy, not feature-led. Real images build authenticity.
*/
export default function BentoServices() {
    return (
        <section id="services" className="services-section">
            <div className="container">
                <div className="services-header">
                    <h2 className="section-title">
                        Everything You Need for <span className="text-gradient">Safe Operations</span>
                    </h2>
                    <p className="section-subtitle">
                        From fully qualified operatives to accredited training and professional
                        testing — we keep your projects compliant, safe, and on schedule.
                    </p>
                </div>

                <div className="services-grid">
                    {/* Staffing Card */}
                    <div className="service-card service-card-featured reveal">
                        <div className="service-image">
                            <img src={staffingImg} alt="Traffic management operatives at work" />
                        </div>
                        <div className="service-body">
                            <h3>Traffic Management Staffing</h3>
                            <p>
                                Highly trained, reliable staff at your fingertips. We provide fully
                                qualified Lantra and Streetworks operatives prepared for any size
                                project — from rapid responses to long-term deployments.
                            </p>
                            <ul className="service-features">
                                <li><span className="check">✓</span> Rapid Deployment Nationwide</li>
                                <li><span className="check">✓</span> 12A/B/C/D Qualified</li>
                                <li><span className="check">✓</span> Vetted, Reliable & Professional</li>
                            </ul>
                            <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn btn-primary">
                                Book Operatives
                            </a>
                        </div>
                    </div>

                    {/* Training Card */}
                    <div className="service-card reveal reveal-delay-1">
                        <div className="service-icon">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                        </div>
                        <h3>Accredited Training</h3>
                        <p>
                            Equip your team with industry-recognised qualifications. Our courses
                            ensure compliance and keep your workforce ready for any challenge on site.
                        </p>
                        <a href="https://sssolutionsltd.co.uk/training/" className="service-link">
                            View Courses <span>→</span>
                        </a>
                    </div>

                    {/* D&A Testing Card */}
                    <div className="service-card reveal reveal-delay-2">
                        <div className="service-icon">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12h6" /><path d="M12 9v6" /><circle cx="12" cy="12" r="10" /></svg>
                        </div>
                        <h3>Drug & Alcohol Testing</h3>
                        <p>
                            Professional, discreet testing to ensure site safety and full industry
                            compliance. Protect your team and your reputation.
                        </p>
                        <a href="https://sssolutionsltd.co.uk/da-testing/" className="service-link">
                            Learn More <span>→</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
