import React from 'react';
import './Services.css';

// Asset imports
import staffingImg from '../assets/service-staffing.png';
import trainingImg from '../assets/service-training.png';
import testingImg from '../assets/service-testing.png';

function ServiceIcon({ children }) {
    return <div className="service-orb">{children}</div>;
}

export default function Services() {
    return (
        <section id="services" className="services-section">
            <div className="container">
                <div className="services-intro">
                    <div className="services-copy">
                        <span className="eyebrow">Labour And Event Support</span>
                        <h2 className="services-title">
                            Traffic management labour
                            <br />
                            for <span className="text-accent">sites and events</span>
                        </h2>
                        <p className="services-lead">
                            SS Solutions supplies qualified traffic management operatives for high-speed,
                            low-speed, streetworks, event traffic management, and fast-response labour cover.
                        </p>
                    </div>

                    <div className="services-visual">
                        <div className="services-circle services-circle-large">
                            <div className="services-product-light">
                                <img
                                    src="https://srl.co.uk/wp-content/uploads/2025/03/25-CityLight-front-product-WEBSITE-1500height.png.webp"
                                    alt="SRL CityLight portable traffic light"
                                />
                            </div>
                        </div>
                        <div className="services-circle services-circle-small services-circle-top">
                            <span>24/7</span>
                        </div>
                        <div className="services-circle services-circle-small services-circle-bottom">
                            <span>Nationwide</span>
                        </div>
                        <div className="services-circle-outline services-circle-outline-one"></div>
                        <div className="services-circle-outline services-circle-outline-two"></div>
                    </div>
                </div>

                <div className="services-products">
                    <div className="services-products-head">
                        <h3 className="services-products-title">Core Services</h3>
                        <p className="services-products-copy">
                            Clear service lines for contractors, principal contractors, event organisers,
                            and teams that need dependable TM labour without the guesswork.
                        </p>
                    </div>

                    <div className="services-grid">
                        <article className="service-card" style={{ '--bg-image': `url(${staffingImg})` }}>
                            <div className="service-card-image"></div>
                            <div className="service-card-content">
                                <ServiceIcon>
                                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                </ServiceIcon>
                                <h4 className="service-title">Labour Only Supply</h4>
                                <p className="service-copy">
                                    Qualified TM operatives supplied for planned works, urgent cover,
                                    day shifts, night shifts, and nationwide deployment.
                                </p>
                                <ul className="service-list">
                                    <li>12A/B, 12C and 12D labour support</li>
                                    <li>From single operatives to full gangs</li>
                                    <li>Fast cover when programmes change</li>
                                </ul>
                                <a href="https://sssolutionsltd.co.uk/book-staff/" className="service-card-btn" aria-label="Book Staff">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </a>
                            </div>
                        </article>

                        <article className="service-card" style={{ '--bg-image': `url(${trainingImg})` }}>
                            <div className="service-card-image"></div>
                            <div className="service-card-content">
                                <ServiceIcon>
                                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                                    </svg>
                                </ServiceIcon>
                                <h4 className="service-title">Event Management</h4>
                                <p className="service-copy">
                                    Traffic management labour for events that need safe setup, controlled access,
                                    crowd movement support, and dependable on-the-day coverage.
                                </p>
                                <ul className="service-list">
                                    <li>Sporting, civic and public events</li>
                                    <li>Reliable labour for event traffic plans</li>
                                    <li>Support for pre-event and live-event delivery</li>
                                </ul>
                                <a href="https://sssolutionsltd.co.uk/book-staff/" className="service-card-btn" aria-label="Book Event Support">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </a>
                            </div>
                        </article>

                        <article className="service-card" style={{ '--bg-image': `url(${testingImg})` }}>
                            <div className="service-card-image"></div>
                            <div className="service-card-content">
                                <ServiceIcon>
                                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                        <line x1="9" y1="3" x2="9" y2="21" />
                                        <path d="M13 8h5" />
                                        <path d="M13 12h5" />
                                        <path d="M13 16h5" />
                                    </svg>
                                </ServiceIcon>
                                <h4 className="service-title">Compliance Support</h4>
                                <p className="service-copy">
                                    Workforce checks and compliance-focused support that help contractors deploy
                                    people with confidence on live operational sites.
                                </p>
                                <ul className="service-list">
                                    <li>D&amp;A testing support</li>
                                    <li>Vetted, site-ready operatives</li>
                                    <li>Safety-led workforce standards</li>
                                </ul>
                                <a href="https://sssolutionsltd.co.uk/drug-alcohol-testing/" className="service-card-btn" aria-label="View Compliance Support">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </a>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    );
}
