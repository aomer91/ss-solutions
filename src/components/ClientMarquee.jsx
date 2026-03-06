import React from 'react';
import './ClientMarquee.css';

/*
  CRO PURPOSE: Social Proof. 
  An infinite scrolling list of leading companies 
  signals that SS Solutions is a trusted industry standard.
*/
export default function ClientMarquee() {
    const partners = [
        {
            name: 'Go Traffic Management',
            logo: 'https://gtm.co.uk/wp-content/themes/gtm/dist/assets/icons/GTMLogo.png'
        },
        {
            name: 'Safezone',
            logo: 'https://safezonetm.com/wp-content/uploads/2024/09/logo_safezone.png'
        },
        {
            name: 'Chevron Traffic Management',
            logo: 'https://logo.clearbit.com/chevrontm.com'
        },
        {
            name: 'Doocey',
            logo: 'https://www.dooceygroup.co.uk/wp-content/uploads/2017/09/Doocey-Group-Header-Logo-Transparency.png'
        }
    ];

    return (
        <div className="marquee-container">
            <div className="marquee-label-wrap">
                <div className="marquee-label">Our Partners</div>
            </div>
            <div className="marquee-wrapper">
                <div className="marquee-content" aria-label="Traffic management partners">
                    {[...partners, ...partners, ...partners].map((partner, index) => (
                        <div key={`${partner.name}-${index}`} className="client-item">
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                loading="lazy"
                                onError={(event) => {
                                    event.currentTarget.style.display = 'none';
                                    event.currentTarget.parentElement.classList.add('client-item-fallback');
                                }}
                            />
                            <span className="client-name">{partner.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
