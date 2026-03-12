import React from 'react';
import './Process.css';

const Process = () => {
    const steps = [
        {
            number: "1",
            title: "Tell Us The Site, Shift And Ticket Level",
            description: "Share the location, dates, shift pattern, and TM requirements so we know exactly what labour support you need."
        },
        {
            number: "2",
            title: "We Match the Right Operatives",
            description: "We identify suitable operatives for your site, event, or scheme based on qualifications, availability, and operational fit."
        },
        {
            number: "3",
            title: "We Confirm And Deploy Fast",
            description: "Once confirmed, labour is scheduled and deployed quickly so your programme keeps moving with minimal disruption."
        }
    ];

    return (
        <section className="process-section section" id="how-it-works">
            <div className="container">
                <div className="process-header">
                    <span className="eyebrow">HOW IT WORKS</span>
                    <h2 className="section-heading">How We Supply Traffic Management Labour</h2>
                    <p className="section-subtitle">
                        A clear labour-supply process for planned works, urgent cover, and event traffic management support.
                    </p>
                </div>

                <div className="process-block">
                    <div className="process-grid">
                        {steps.map((step, index) => (
                            <div key={index} className="process-step">
                                <div className="process-card-header">
                                    <span className="process-number">{step.number}</span>
                                </div>
                                <h3 className="process-step-title">{step.title}</h3>
                                <p className="process-step-desc">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
