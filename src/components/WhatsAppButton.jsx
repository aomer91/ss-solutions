import React, { useEffect, useRef, useState } from 'react';
import './WhatsAppButton.css';

const whatsappMessage = 'Hi SS Solutions, I need traffic management labour support for a site, scheme, or event.';
const whatsappHref = `https://wa.me/447377970142?text=${encodeURIComponent(whatsappMessage)}`;

function WhatsAppIcon() {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
            <path
                fill="currentColor"
                d="M19.11 17.23c-.29-.15-1.71-.84-1.98-.94-.27-.1-.46-.15-.66.15-.2.29-.76.94-.94 1.13-.17.2-.35.22-.64.07-.29-.15-1.24-.46-2.36-1.47-.87-.78-1.45-1.75-1.62-2.04-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.59-.91-2.17-.24-.58-.48-.5-.66-.51l-.56-.01c-.2 0-.52.07-.79.37-.27.29-1.04 1.01-1.04 2.47 0 1.45 1.06 2.86 1.2 3.06.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.7.63.71.22 1.35.19 1.86.12.57-.08 1.71-.7 1.95-1.38.24-.67.24-1.25.17-1.38-.07-.12-.27-.2-.56-.35Z"
            />
            <path
                fill="currentColor"
                d="M16.03 3.2c-7.05 0-12.78 5.72-12.78 12.76 0 2.25.59 4.45 1.7 6.39L3.2 28.8l6.61-1.73a12.82 12.82 0 0 0 6.22 1.59h.01c7.04 0 12.77-5.72 12.77-12.77 0-3.41-1.33-6.61-3.74-9.02A12.69 12.69 0 0 0 16.03 3.2Zm0 23.3h-.01a10.7 10.7 0 0 1-5.46-1.5l-.39-.23-3.92 1.03 1.05-3.82-.25-.4a10.58 10.58 0 0 1-1.63-5.67c0-5.88 4.78-10.66 10.67-10.66 2.85 0 5.53 1.11 7.54 3.12a10.58 10.58 0 0 1 3.12 7.54c0 5.88-4.79 10.59-10.72 10.59Z"
            />
        </svg>
    );
}

export default function WhatsAppButton() {
    const [isOpen, setIsOpen] = useState(false);
    const rootRef = useRef(null);

    useEffect(() => {
        function handlePointerDown(event) {
            if (!rootRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div ref={rootRef} className={`whatsapp-shell ${isOpen ? 'is-open' : ''}`}>
            <div className={`whatsapp-panel ${isOpen ? 'is-visible' : ''}`} aria-hidden={!isOpen}>
                <div className="whatsapp-panel-head">
                    <div className="whatsapp-panel-avatar">
                        <WhatsAppIcon />
                    </div>
                    <div className="whatsapp-panel-meta">
                        <strong>SS Solutions</strong>
                        <span>Typically replies within minutes</span>
                    </div>
                    <button
                        type="button"
                        className="whatsapp-panel-close"
                        aria-label="Close WhatsApp chat preview"
                        onClick={() => setIsOpen(false)}
                    >
                        <span></span>
                        <span></span>
                    </button>
                </div>

                <div className="whatsapp-panel-body">
                    <div className="whatsapp-chat-date">Today</div>
                    <div className="whatsapp-chat-bubble">
                        <p>Hi there. Need traffic management labour or event support?</p>
                        <span>We can help with labour-only cover, urgent shifts, and event deployment.</span>
                        <time dateTime="PT09H58M">09:58</time>
                    </div>
                </div>

                <div className="whatsapp-panel-foot">
                    <a
                        href={whatsappHref}
                        className="whatsapp-start-link"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span className="whatsapp-start-copy">
                            <strong>Start chat on WhatsApp</strong>
                            <small>{whatsappMessage}</small>
                        </span>
                        <span className="whatsapp-start-send" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                                <path
                                    d="M4 11.8 19.2 5.4c.7-.3 1.3.4 1.1 1.1L13.9 21.7c-.3.8-1.5.7-1.7-.2l-1.3-5.2-5.1-1.4c-.9-.2-1-.5-1.8-1.1-.5-.4-.4-1.6 0-2Z"
                                    fill="currentColor"
                                />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>

            <button
                type="button"
                className="whatsapp-float"
                aria-label={isOpen ? 'Close WhatsApp chat preview' : 'Open WhatsApp chat preview'}
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
            >
                <WhatsAppIcon />
            </button>
        </div>
    );
}
