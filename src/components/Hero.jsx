import React from 'react';
import './Hero.css';
import heroVideo from '../assets/hero.mp4';
import heroFallback from '../assets/hero-bg.jpg';

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-bg">
                <video
                    src={heroVideo}
                    poster={heroFallback}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="hero-video"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="container hero-content">
                <div className="hero-text-block">
                    <h1 className="hero-title">
                        The Complete Ecosystem<br />
                        for Traffic Management
                    </h1>
                    <p className="hero-subtitle">
                        From deploying fully qualified operatives to industry-leading training and D&A compliance.
                        We provide the foundation for safe, compliant, and efficient sites nationwide.
                    </p>

                    <div className="hero-ctas">
                        <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn btn-primary">
                            Book Staff
                        </a>
                        <a href="https://sssolutionsltd.co.uk/training/" className="btn btn-secondary">
                            Explore Training
                        </a>
                    </div>

                    <div className="hero-trust-row">
                        <div className="trust-item">
                            <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 5L5 9L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>LANTRA QUALIFIED</span>
                        </div>
                        <div className="trust-item">
                            <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 5L5 9L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>STREETWORKS APPROVED</span>
                        </div>
                        <div className="trust-item">
                            <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 5L5 9L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>NATIONWIDE COVERAGE</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
