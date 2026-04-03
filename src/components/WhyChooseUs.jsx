import React from 'react';
import './WhyChooseUs.css';
import { ShieldCheck, Headphones, Tag, Plane } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <ShieldCheck size={30} />,
            title: "Ultimate Flexibility",
            desc: "You're in control, with free cancellation and payment options to satisfy any plan or budget."
        },
        {
            icon: <Headphones size={30} />,
            title: "Memorable Experiences",
            desc: "Browse and book tours and activities so incredible, you'll want to tell your friends."
        },
        {
            icon: <Tag size={30} />,
            title: "Quality at Our Core",
            desc: "High quality standards. Millions of reviews. A tour company you can trust."
        },
        {
            icon: <Plane size={30} />,
            title: "Award-Winning Support",
            desc: "New price? New plan? No problem. We're here to help, 24/7."
        }
    ];

    return (
        <section className="why-choose-section">
            <div className="container">
                <div className="why-choose-header">
                    <span className="section-subtitle">Why Choose Nature Quest Travel</span>
                    <h2 className="section-title">We are Professional Planners <br /> For Your Vacations</h2>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon-box">
                                {feature.icon}
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
