import React from 'react';
import './WhyUs.css';

export default function WhyUs() {
    return (
        <section id="whyus" className="section bg-white">
            <div className="container">
                <div className="whyus-header">
                    <span className="eyebrow">WHY CHOOSE US</span>
                    <h2 className="section-heading">Uncompromising Standards</h2>
                    <p className="section-subtitle">
                        We don't just provide staff. We provide peace of mind through rigorous training, proactive management, and an unyielding commitment to safety.
                    </p>
                </div>

                <div className="whyus-grid">
                    <div className="whyus-card">
                        <h3 className="whyus-stat">24/7</h3>
                        <p className="whyus-desc">Rapid response deployment across the UK network.</p>
                    </div>
                    <div className="whyus-card">
                        <h3 className="whyus-stat">100%</h3>
                        <p className="whyus-desc">Fully compliant with Lantra and NHSS standards.</p>
                    </div>
                    <div className="whyus-featured">
                        <h3 className="whyus-featured-title">Strict Compliance</h3>
                        <ul className="whyus-bullets">
                            <li><span className="check">✓</span> All operatives fully vetted</li>
                            <li><span className="check">✓</span> Regular D&A testing</li>
                            <li><span className="check">✓</span> Comprehensive risk RAMS</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
