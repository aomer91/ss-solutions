import React from 'react';
import './WhyUs.css';
import siteDeploymentImg from '../assets/whyus/site-deployment.jpg';
import trainingAcademyImg from '../assets/whyus/training-academy.jpg';
import complianceTestingImg from '../assets/whyus/compliance-testing.jpg';

export default function WhyUs() {
    const stories = [
        {
            image: siteDeploymentImg,
            alt: 'Temporary traffic management setup on a city street',
            title: 'Vetted, Qualified, Site-Ready',
            description: 'We supply traffic management operatives who are checked, briefed, and ready to step into live works, planned schemes, and reactive cover.',
            href: 'https://sssolutionsltd.co.uk/book-staff/',
            label: 'Labour'
        },
        {
            image: trainingAcademyImg,
            alt: 'Training room prepared for professional learning',
            title: 'Events And Live-Site Cover',
            description: 'From roadworks and streetworks to public events, we match the right TM labour to the environment, pace, and operational demands of the job.',
            href: 'https://sssolutionsltd.co.uk/book-staff/',
            label: 'Events'
        },
        {
            image: complianceTestingImg,
            alt: 'Laboratory handling test samples for compliance screening',
            title: 'Compliance Built Into Every Booking',
            description: 'Safety standards matter. We support workforce compliance with D&A testing and a labour supply process built around reliable deployment.',
            href: 'https://sssolutionsltd.co.uk/drug-alcohol-testing/',
            label: 'Compliance'
        }
    ];

    return (
        <section id="whyus" className="section bg-white">
            <div className="container">
                <div className="whyus-header-flex">
                    <div className="whyus-header-left">
                        <span className="eyebrow">WHY CHOOSE US</span>
                        <h2 className="section-heading">Why Contractors And Event Teams Use SS Solutions</h2>
                    </div>
                    <div className="whyus-header-right">
                        <p className="section-subtitle">
                            Clear communication, dependable labour, and a workforce built for live environments where timing, safety, and reliability matter.
                        </p>
                    </div>
                </div>

                <div className="whyus-grid">
                    {stories.map((story, index) => (
                        <article key={story.title} className={`whyus-card card-project-${index + 1}`}>
                            <div className="whyus-image-container">
                                <img src={story.image} alt={story.alt} />
                            </div>
                            <div className="whyus-content">
                                <span className="whyus-tag">{story.label}</span>
                                <h3 className="whyus-card-title">{story.title}</h3>
                                <p className="whyus-desc">{story.description}</p>
                                <a href={story.href} className="whyus-link">
                                    Learn more
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
