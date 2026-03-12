import React from 'react';
import './CTA.css';

import nightTraffic from '../assets/cta/night-traffic.png';

export default function CTA() {
    return (
        <section className="cta-block">
            <div className="container cta-flex">
                <div className="cta-text-content">
                    <span className="cta-eyebrow">Book Labour Or Event Support</span>
                    <h2 className="cta-h2">Need qualified TM labour for a site, scheme, or event?</h2>
                    <p className="cta-p">Speak to SS Solutions about labour-only traffic management support, urgent cover, or event management staffing across the UK.</p>
                    <div className="cta-proof">
                        <span>24/7 coverage</span>
                        <span>Qualified operatives</span>
                        <span>Event support</span>
                    </div>
                    <div className="cta-action">
                        <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn btn-light btn-lg">Book Staff</a>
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
