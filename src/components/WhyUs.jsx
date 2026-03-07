import React from 'react';
import './WhyUs.css';
import highSpeedImg from '../assets/success-stories/project1.png';
import urbanImg from '../assets/success-stories/project2.png';
import stadiumImg from '../assets/success-stories/project3.png';

export default function WhyUs() {
    return (
        <section id="whyus" className="section bg-white">
            <div className="container">
                <div className="whyus-header-flex">
                    <div className="whyus-header-left">
                        <span className="eyebrow">WHY CHOOSE US</span>
                        <h2 className="section-heading">Uncompromising Standards</h2>
                    </div>
                    <div className="whyus-header-right">
                        <p className="section-subtitle">
                            We don't just provide staff. We provide peace of mind through rigorous training, proactive management, and an unyielding commitment to safety.
                        </p>
                    </div>
                </div>

                <div className="whyus-grid">
                    <div className="whyus-card card-project-one">
                        <div className="whyus-image-container placeholder-one">
                            <div className="whyus-image-placeholder"></div>
                        </div>
                        <div className="whyus-content">
                            <h3 className="whyus-card-title">Intel-Driven Deployment</h3>
                            <p className="whyus-desc">We go beyond simple staffing. By deeply understanding your project's unique technical needs, we ensure the perfect individual is placed for maximum operational efficiency.</p>
                            <button className="whyus-btn">See story</button>
                        </div>
                    </div>

                    <div className="whyus-card card-project-two">
                        <div className="whyus-image-container placeholder-two">
                            <div className="whyus-image-placeholder"></div>
                        </div>
                        <div className="whyus-content">
                            <h3 className="whyus-card-title">Live-Site Visibility</h3>
                            <p className="whyus-desc">Experience absolute transparency with our bespoke proprietary software. Our clients can monitor site status and operative performance in real-time, 24/7.</p>
                            <button className="whyus-btn">See story</button>
                        </div>
                    </div>

                    <div className="whyus-card card-project-three">
                        <div className="whyus-image-container placeholder-three">
                            <div className="whyus-image-placeholder"></div>
                        </div>
                        <div className="whyus-content">
                            <h3 className="whyus-card-title">Elite Operational Command</h3>
                            <p className="whyus-desc">Our operatives are not just workers; they are managers. Highly trained to take command, keep you informed, and ensure the site is managed to the highest standard.</p>
                            <button className="whyus-btn">See story</button>
                        </div>
                    </div>

                    <div className="whyus-card card-project-four">
                        <div className="whyus-image-container placeholder-four">
                            <div className="whyus-image-placeholder"></div>
                        </div>
                        <div className="whyus-content">
                            <h3 className="whyus-card-title">The SS Solutions Academy</h3>
                            <p className="whyus-desc">Rooted in deep industry knowledge, our internal academy provides sector-leading training that sets the benchmark for safety and professional excellence.</p>
                            <button className="whyus-btn">See story</button>
                        </div>
                    </div>

                    <div className="whyus-card card-project-five">
                        <div className="whyus-image-container placeholder-five">
                            <div className="whyus-image-placeholder"></div>
                        </div>
                        <div className="whyus-content">
                            <h3 className="whyus-card-title">Gold-Standard Compliance</h3>
                            <p className="whyus-desc">We maintain a world-class, zero-compromise approach to safety with rigorous, regular drug and alcohol testing schedules across our entire workforce.</p>
                            <button className="whyus-btn">See story</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
