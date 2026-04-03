import React from 'react';
import './HowItWorks.css';
import { Search, MapPin, TicketCheck, HeartHandshake } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            icon: <Search size={30} />,
            title: "Find Destination",
            desc: "Discover your next adventure from our wide range of breathtaking locations.",
            step: "01"
        },
        {
            icon: <MapPin size={30} />,
            title: "Pick Your Package",
            desc: "Choose the perfect tour package that fits your budget and travel style.",
            step: "02"
        },
        {
            icon: <TicketCheck size={30} />,
            title: "Book Your Slot",
            desc: "Secure your place with our easy and safe booking system in just minutes.",
            step: "03"
        },
        {
            icon: <HeartHandshake size={30} />,
            title: "Travel & Enjoy",
            desc: "Pack your bags and create memories that will last a lifetime with our support.",
            step: "04"
        }
    ];

    return (
        <section className="how-it-works-section">
            {/* <div className="container">
                <div className="how-header">
                    <span className="section-subtitle">Our Process</span>
                    <h2 className="section-title">How To Plan Your <br /> Perfect Vacation</h2>
                </div>

                <div className="steps-container">
                    <div className="steps-line"></div>
                    {steps.map((item, index) => (
                        <div key={index} className="step-card">
                            <div className="step-circle">
                                <div className="step-badge">{item.step}</div>
                                <div className="step-icon-inner">
                                    {item.icon}
                                </div>
                            </div>
                            <div className="step-content">
                                <h3 className="step-title">{item.title}</h3>
                                <p className="step-desc">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div> */}
        </section>
    );
};

export default HowItWorks;
