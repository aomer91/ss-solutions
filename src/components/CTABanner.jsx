import React from 'react';
import './CTABanner.css';

/*
  CRO PURPOSE: The "Action" phase of the funnel.
  A highly contrasting block using the brand's primary color
  to draw the eye and create urgency for booking.
*/
export default function CTABanner() {
    return (
        <section className="cta-section">
            <div className="container">
                <div className="cta-box reveal">
                    <div className="cta-content">
                        <h2>Ready to book staff for your project?</h2>
                        <p>Let us provide fully qualified operatives today.</p>
                    </div>
                    <div className="cta-actions">
                        <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn btn-white btn-lg">
                            Book Staff
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
