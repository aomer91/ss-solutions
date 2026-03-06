import React from 'react';
import './Process.css';

export default function Process() {
    const steps = [
        {
            id: '01',
            title: 'Consultation & Scoping',
            desc: 'We analyze your site requirements, traffic flow, and regulatory needs to engineer a robust staffing solution.'
        },
        {
            id: '02',
            title: 'Vetting & Deployment',
            desc: 'Our Lantra-qualified and strictly vetted operatives are briefed and deployed to your site precisely on schedule.'
        },
        {
            id: '03',
            title: 'Active Management',
            desc: 'We provide 24/7 support and dynamic monitoring to ensure strict compliance and absolute site safety at all times.'
        }
    ];

    return (
        <section id="process" className="section bg-white">
            <div className="container">

                <div className="process-header">
                    <span className="eyebrow">OPERATIONAL FLOW</span>
                    <h2 className="section-heading">Engineered Process</h2>
                    <p className="section-subtitle">
                        Our streamlined methodology ensures absolute efficiency and uncompromised safety on every infrastructure project.
                    </p>
                </div>

                <div className="process-timeline">
                    <div className="timeline-trail"></div>

                    <div className="timeline-steps">
                        {steps.map((step, index) => (
                            <div key={index} className="timeline-node">
                                <div className="node-marker">
                                    <span>{step.id}</span>
                                </div>
                                <div className="node-content">
                                    <h3 className="node-title">{step.title}</h3>
                                    <p className="node-desc">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
