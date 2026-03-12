import React from 'react';
import './Footer.css';
import logo from '../assets/brand/logo-with-bg.png';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer-site">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <span className="footer-kicker">SS Solutions Ltd</span>
                        <div className="footer-logo-frame" style={{ '--footer-logo': `url(${logo})` }} aria-label="SS Solutions Logo" />
                        <p>
                            Temporary traffic management labour, training, and compliance support shaped for live sites that need dependable delivery.
                        </p>
                        <div className="footer-badges">
                            <span>Nationwide Coverage</span>
                            <span>24/7 Response</span>
                        </div>
                    </div>

                    <div className="footer-contact">
                        <h4>Direct Contact</h4>
                        <ul>
                            <li>
                                <span className="contact-label">Email:</span>
                                <a href="mailto:emily@sssolutionsltd.co.uk">emily@sssolutionsltd.co.uk</a>
                            </li>
                            <li>
                                <span className="contact-label">Mobile:</span>
                                <a href="tel:07377970142">07377970142</a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-hq">
                        <h4>Office HQ</h4>
                        <ul>
                            <li>
                                Unit 2, Mapplewell & Staincross Village Hall<br />
                                Darton Lane, Barnsley,<br />
                                South Yorkshire, S75 6AL
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="copyright">
                        © {currentYear} SS Solutions Ltd. All rights reserved.
                    </p>
                    <div className="social-links">
                        <a href="https://www.facebook.com/p/SSSolutions-Ltd-100078017234191/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                        </a>
                        <a href="https://www.linkedin.com/company/salost-staffing-solutions-ltd" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                        </a>
                        <a href="https://www.instagram.com/ss_solutions_ltd/?g=5" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
