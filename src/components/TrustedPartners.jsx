import React from 'react';
import './TrustedPartners.css';

const TrustedPartners = () => {
    const partners = [
        { name: "Expedia", logo: "https://upload.wikimedia.org/wikipedia/commons/d/df/Expedia_Logo_2023.svg" },
        { name: "TripAdvisor", logo: "https://upload.wikimedia.org/wikipedia/commons/3/30/TripAdvisor_Logo.svg" },
        { name: "Booking.com", logo: "https://upload.wikimedia.org/wikipedia/commons/b/be/Booking.com_logo.svg" },
        { name: "Airbnb", logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg" },
        { name: "Hilton", logo: "https://upload.wikimedia.org/wikipedia/commons/b/be/Hilton_logo.svg" }
    ];

    // Double the partners array for seamless infinite scroll
    const loopedPartners = [...partners, ...partners];

    return (
        <section className="trusted-partners-section">
            <div className="container">
                <span className="partners-title">TRUSTED BY OVER 1500+ TRAVEL COMPANIES WORLDWIDE</span>
                <div className="partners-slider-container">
                    <div className="partners-track">
                        {loopedPartners.map((partner, index) => (
                            <div key={index} className="partner-logo">
                                <img src={partner.logo} alt={partner.name} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustedPartners;
