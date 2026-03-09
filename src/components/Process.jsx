import React from 'react';
import './Process.css';

const Process = () => {
    const steps = [
        {
            number: "1",
            title: "Tell Us What You Need",
            description: "Share your site, programme, and qualification requirements for planned works or urgent cover."
        },
        {
            number: "2",
            title: "We Match the Right Operatives",
            description: "We identify qualified TTM operatives suited to the live-site conditions, scope, and pace of your job."
        },
        {
            number: "3",
            title: "We Deploy Fast",
            description: "Operatives are briefed, scheduled, and deployed quickly so your site stays moving with minimal disruption."
        }
    ];

    return (
        <section className="process-section section" id="how-it-works">
            <div className="container">
                <div className="process-header">
                    <span className="eyebrow">HOW IT WORKS</span>
                    <h2 className="section-heading">How We Support Your Site</h2>
                    <p className="section-subtitle">
                        A straightforward supply process built for live sites, urgent cover, and dependable temporary traffic management support.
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
