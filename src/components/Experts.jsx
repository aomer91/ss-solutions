import React from 'react';
import './Experts.css';
import expertsVideo from '../assets/videos/experts-bg.mp4';

export default function Experts() {
    return (
        <section className="experts-wrapper section">
            <div className="container">
                <div className="experts-card">
                    <div className="experts-background">
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="experts-video"
                        >
                            <source src={expertsVideo} type="video/mp4" />
                        </video>
                        <div className="experts-overlay"></div>
                    </div>

                    <div className="experts-content">
                        <h2 className="experts-title">Dependable TTM Labour Supply</h2>
                        <p className="experts-subtitle">
                            Qualified operatives, fast deployment, and nationwide support for temporary traffic management projects that need safe, site-ready teams.
                        </p>
                        <div className="experts-actions">
                            <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn btn-primary btn-lg experts-btn">Book Staff</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
