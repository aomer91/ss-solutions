import React from 'react';
import './WhyUs.css';
import siteDeploymentImg from '../assets/whyus/site-deployment.jpg';
import trainingAcademyImg from '../assets/whyus/training-academy.jpg';
import complianceTestingImg from '../assets/whyus/compliance-testing.jpg';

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
                        <div className="whyus-image-container">
                            <img src={siteDeploymentImg} alt="Temporary traffic management setup on a city street" />
                        </div>
                        <div className="whyus-content">
                            <h3 className="whyus-card-title">Operational Deployment</h3>
                            <p className="whyus-desc">We match qualified operatives to the site, maintain clear visibility across live works, and keep contractors informed with dependable on-the-ground support.</p>
                            <button className="btn btn-soft btn-sm whyus-btn">See story</button>
                        </div>
                    </div>

                    <div className="whyus-card card-project-four">
                        <div className="whyus-image-container">
                            <img src={trainingAcademyImg} alt="Training room prepared for professional learning" />
                        </div>
                        <div className="whyus-content">
                            <h3 className="whyus-card-title">The SS Solutions Academy</h3>
                            <p className="whyus-desc">Rooted in deep industry knowledge, our internal academy provides sector-leading training that sets the benchmark for safety and professional excellence.</p>
                            <button className="btn btn-soft btn-sm whyus-btn">See story</button>
                        </div>
                    </div>

                    <div className="whyus-card card-project-five">
                        <div className="whyus-image-container">
                            <img src={complianceTestingImg} alt="Laboratory handling test samples for compliance screening" />
                        </div>
                        <div className="whyus-content">
                            <h3 className="whyus-card-title">Gold-Standard Compliance</h3>
                            <p className="whyus-desc">We maintain a world-class, zero-compromise approach to safety with rigorous, regular drug and alcohol testing schedules across our entire workforce.</p>
                            <button className="btn btn-soft btn-sm whyus-btn">See story</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
