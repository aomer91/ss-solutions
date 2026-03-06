import React from 'react';
import './TrustBanner.css';

/*
  CRO PURPOSE: Building Trust (The "Trust" phase of the funnel).
  Showing the journey from 2 operatives to 200+ adds a human element
  and proves longevity and reliability in the industry.
*/
export default function TrustBanner() {
    return (
        <section className="trust-section">
            <div className="container">
                <div className="trust-content reveal">
                    <div className="trust-text">
                        <h2 className="section-title">
                            Providing qualified professionals <span className="text-gradient">you can rely on.</span>
                        </h2>
                        <p className="trust-description">
                            At SS Solutions Ltd, we pride ourselves on our journey from humble beginnings
                            with just two traffic management operatives and one client. Today, we are
                            thrilled to serve over 30 leading clients with a dedicated, highly-trained
                            team of more than 200 qualified operatives nationwide.
                        </p>
                    </div>

                    <div className="trust-grid">
                        <div className="trust-card reveal reveal-delay-1">
                            <div className="trust-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            </div>
                            <h4>200+</h4>
                            <p>Qualified Operatives</p>
                        </div>
                        <div className="trust-card reveal reveal-delay-2">
                            <div className="trust-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
                            </div>
                            <h4>30+</h4>
                            <p>Active Clients</p>
                        </div>
                        <div className="trust-card reveal reveal-delay-3">
                            <div className="trust-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                            </div>
                            <h4>10+</h4>
                            <p>Years Experience</p>
                        </div>
                        <div className="trust-card reveal reveal-delay-3">
                            <div className="trust-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            </div>
                            <h4>100%</h4>
                            <p>Safety Compliant</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
