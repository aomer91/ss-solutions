import React, { useEffect, useState } from 'react';
import './ClientMarquee.css';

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

export default function ClientMarquee() {
    const [visiblePartners, setVisiblePartners] = useState([]);

    useEffect(() => {
        let isMounted = true;

        async function resolvePartners() {
            const checks = await Promise.all(
                partners.map(
                    (partner) =>
                        new Promise((resolve) => {
                            const image = new Image();
                            image.onload = () => resolve(image.naturalWidth > 0 ? partner : null);
                            image.onerror = () => resolve(null);
                            image.src = partner.logo;
                        })
                )
            );

            if (isMounted) {
                setVisiblePartners(checks.filter(Boolean));
            }
        }

        resolvePartners();

        return () => {
            isMounted = false;
        };
    }, []);

    function renderTrack(trackLabel) {
        return (
            <div className="marquee-track" aria-hidden={trackLabel !== 'primary'}>
                {visiblePartners.map((partner) => (
                    <div key={`${trackLabel}-${partner.name}`} className="client-item">
                        <img
                            src={partner.logo}
                            alt={partner.name}
                            loading="lazy"
                        />
                    </div>
                ))}
            </div>
        );
    }

    if (visiblePartners.length === 0) {
        return null;
    }

    return (
        <section className="marquee-container">
            <div className="container">
                <div className="marquee-label">Trusted By Industry Teams</div>
            </div>
            <div className="marquee-wrapper">
                <div className="marquee-content" aria-label="Traffic management partners">
                    {renderTrack('primary')}
                    {renderTrack('secondary')}
                </div>
            </div>
        </section>
    );
}
