import React from 'react';
import './ClientMarquee.css';

/*
  CRO PURPOSE: Social Proof. 
  An infinite scrolling list of leading companies 
  signals that SS Solutions is a trusted industry standard.
*/
export default function ClientMarquee() {
    const clients = [
        "GTM", "Chevron", "Safezone", "Highways England"
    ];

    return (
        <div className="marquee-container">
            <div className="marquee-label">Trusted by industry leaders</div>
            <div className="marquee-wrapper">
                <div className="marquee-content">
                    {/* Multiple repetitions for seamless looping with fewer clients */}
                    {[...clients, ...clients, ...clients, ...clients].map((client, index) => (
                        <div key={index} className="client-item">
                            {client}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
