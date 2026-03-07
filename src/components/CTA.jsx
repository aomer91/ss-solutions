import React from 'react';
import './CTA.css';

import nightTraffic from '../assets/cta/night-traffic.png';

export default function CTA() {
    return (
        <section className="cta-block">
            <div className="container cta-flex">
                <div className="cta-text-content">
                    <span className="cta-eyebrow">IMMEDIATE RESPONSE</span>
                    <h2 className="cta-h2">Ready to book staff for your project?</h2>
                    <p className="cta-p">Connect with our operations team for qualified operatives and 24/7 nationwide support.</p>
                    <div className="cta-action">
                        <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn btn-white btn-large">Book Staff Today</a>
                    </div>
                </div>
                <div className="cta-visual">
                    <div className="cta-image-mask">
                        <img src={nightTraffic} alt="Night Traffic" className="cta-image" />
                    </div>
                </div>
            </div>
        </section>
    );
}
