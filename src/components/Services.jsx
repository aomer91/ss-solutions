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
                        <span className="eyebrow">Operational Support</span>
                        <h2 className="services-title">
                            Integrated traffic staffing
                            <br />
                            built for <span className="text-accent">live sites</span>
                        </h2>
                        <p className="services-lead">
                            From qualified operatives to accredited training and D&amp;A compliance,
                            SS Solutions supports traffic management teams with dependable staffing and
                            practical site-ready services.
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
                            Practical support for contractors who need qualified people, compliant teams,
                            and fast operational response.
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
                                <h4 className="service-title">Traffic Staffing</h4>
                                <p className="service-copy">
                                    Qualified Lantra and Streetworks operatives for planned works, rapid response,
                                    and nationwide deployment.
                                </p>
                                <ul className="service-list">
                                    <li>12A/B/C/D qualified teams</li>
                                    <li>Urgent cover when schedules shift</li>
                                    <li>Reliable support across the UK</li>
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
                                <h4 className="service-title">Accredited Training</h4>
                                <p className="service-copy">
                                    Industry-recognised training that keeps your workforce compliant, site-ready,
                                    and easier to deploy with confidence.
                                </p>
                                <ul className="service-list">
                                    <li>Recognised qualifications</li>
                                    <li>Compliance-focused delivery</li>
                                    <li>Built around operational needs</li>
                                </ul>
                                <a href="https://sssolutionsltd.co.uk/training/" className="service-card-btn" aria-label="View Training">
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
                                <h4 className="service-title">D&amp;A Testing</h4>
                                <p className="service-copy">
                                    Professional, discreet testing to support safe sites, maintain standards,
                                    and protect contractor confidence.
                                </p>
                                <ul className="service-list">
                                    <li>Discreet on-site testing</li>
                                    <li>Safety-first compliance support</li>
                                    <li>Suitable for live operational teams</li>
                                </ul>
                                <a href="https://sssolutionsltd.co.uk/drug-alcohol-testing/" className="service-card-btn" aria-label="Learn More">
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
