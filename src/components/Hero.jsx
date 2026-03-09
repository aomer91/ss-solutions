import React, { useEffect, useState } from 'react';
import './Hero.css';
import heroVideo from '../assets/hero/hero.mp4';
import heroFallback from '../assets/hero/hero-bg.jpg';

export default function Hero() {
    const [stats, setStats] = useState({
        operatives: 2,
        contractors: 1,
        years: 0
    });

    useEffect(() => {
        const statConfig = {
            operatives: { from: 2, to: 200 },
            contractors: { from: 1, to: 30 },
            years: { from: 0, to: 10 }
        };

        const duration = 1600;
        const startTime = performance.now();
        let frameId;

        const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);

            setStats({
                operatives: Math.round(
                    statConfig.operatives.from +
                    (statConfig.operatives.to - statConfig.operatives.from) * progress
                ),
                contractors: Math.round(
                    statConfig.contractors.from +
                    (statConfig.contractors.to - statConfig.contractors.from) * progress
                ),
                years: Math.round(
                    statConfig.years.from +
                    (statConfig.years.to - statConfig.years.from) * progress
                )
            });

            if (progress < 1) {
                frameId = requestAnimationFrame(tick);
            }
        };

        frameId = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(frameId);
    }, []);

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
                    <div className="hero-main-content">
                        <span className="hero-kicker">Temporary Traffic Management</span>
                        <h1 className="hero-title">
                            <span className="hero-title-main">TTM</span>
                            <br />
                    <span className="hero-title-accent">Labour Solutions</span>
                        </h1>
                        <p className="hero-subtitle">
                            Supplying qualified operatives for temporary traffic management, live-site delivery,
                            urgent cover, and nationwide deployment across the UK.
                        </p>

                        <div className="hero-ctas">
                            <a href="https://sssolutionsltd.co.uk/book-staff/" className="btn btn-primary hero-btn-primary">
                                Book Staff
                            </a>
                            <a href="https://sssolutionsltd.co.uk/training/" className="btn btn-secondary hero-btn-secondary">
                                View Training
                            </a>
                        </div>
                    </div>

                    <div className="hero-lower-zone">
                        <div className="hero-stats-shell">
                            <div className="hero-stats-card">
                                <div className="hero-stat">
                                    <strong>{stats.operatives}+</strong>
                                    <span>Operatives</span>
                                </div>
                                <div className="hero-stat-divider"></div>
                                <div className="hero-stat">
                                    <strong>{stats.contractors}+</strong>
                                    <span>Contractors</span>
                                </div>
                                <div className="hero-stat-divider"></div>
                                <div className="hero-stat">
                                    <strong>{stats.years}+</strong>
                                    <span>Years Exp</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
