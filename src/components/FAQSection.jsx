import React, { useState } from 'react';
import './FAQSection.css';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "How do I book a tour package?",
            answer: "You can easily book a tour package through our website. Select your destination, choose a package, and click 'Book Now'. Follow the instructions to complete your payment securely."
        },
        {
            question: "Are your tour guides professional?",
            answer: "Absolutely! All our tour guides are licensed professionals with years of experience. They are locals who know the hidden gems and stories of every destination."
        },
        {
            question: "What is your cancellation policy?",
            answer: "We offer free cancellation up to 48 hours before the tour starts for most packages. Some special adventure tours may have different policies, which are clearly mentioned in the booking details."
        },
        {
            question: "Do you provide customized tour packages?",
            answer: "Yes, we specialize in tailor-made experiences. You can contact our support team with your requirements, and we will create a personalized itinerary just for you."
        },
        {
            question: "What should I carry for Himalayan treks?",
            answer: "For Himalayan treks, we provide a complete packing list. Generally, you need warm layers, sturdy trekking boots, a good backpack, and personal medication."
        }
    ];

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="faq-section">
            <div className="container faq-container-new">
                <div className="faq-header">
                    <span className="section-subtitle">Common Questions</span>
                    <h2 className="section-title">Frequently Asked <br /> Questions & Answers</h2>

                    <div className="support-info-card">
                        <p className="faq-intro-text">
                            Everything you need to know about our services. Can’t find an answer?
                            Contact our <span className="faq-link">24/7 support team</span> for help.
                        </p>
                    </div>
                </div>

                <div className="faq-accordion">
                    {faqs.map((faq, index) => (
                        <div key={index} className={`faq-item ${openIndex === index ? 'active' : ''}`}>
                            <div className="faq-question" onClick={() => toggleAccordion(index)}>
                                <div className="q-left">
                                    <div className="q-icon-wrap">
                                        <HelpCircle size={18} strokeWidth={2.5} />
                                    </div>
                                    <span>{faq.question}</span>
                                </div>
                                <div className="chevron-icon">
                                    <ChevronDown size={22} strokeWidth={2.5} />
                                </div>
                            </div>
                            <div className="faq-answer">
                                <div className="ans-inner">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
