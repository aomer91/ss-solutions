import React from 'react';
import './Process.css';

export default function Process() {
    const steps = [
        {
            id: '01',
            title: 'Tell Us What You Need',
            desc: 'Share your site, programme, shift pattern, and qualification requirements for planned works or urgent cover.'
        },
        {
            id: '02',
            title: 'We Match the Right Operatives',
            desc: 'We identify qualified traffic management operatives suited to the live-site conditions, scope, and pace of your job.'
        },
        {
            id: '03',
            title: 'We Deploy Fast',
            desc: 'Operatives are briefed, scheduled, and deployed quickly so your site stays moving with minimal disruption.'
        },
        {
            id: '04',
            title: 'We Keep You Covered',
            desc: 'Ongoing communication, training support, and compliance standards help maintain safe, reliable site delivery.'
        }
    ];

    return (
        <section id="process" className="section process-section">
            <div className="container">
                <div className="process-header">
                    <span className="eyebrow">HOW IT WORKS</span>
                    <h2 className="section-heading">From Request to Deployment</h2>
                    <p className="section-subtitle">
                        A straightforward supply process built for live sites, urgent cover, and dependable temporary traffic management support.
                    </p>
                </div>

                <div className="process-timeline">
                    <div className="timeline-trail"></div>

                    <div className="timeline-steps">
                        {steps.map((step) => (
                            <div key={step.id} className="timeline-node">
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
