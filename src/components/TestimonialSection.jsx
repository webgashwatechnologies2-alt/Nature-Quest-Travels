import React from 'react';
import './TestimonialSection.css';
import { Star, Quote } from 'lucide-react';

const TestimonialSection = () => {
    const testimonials = [
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'Travel Enthusiast',
            text: 'Nature Quest Travel made our Himachal trip unforgettable. The guides were professional and the itinerary was perfectly balanced.',
            rating: 5,
        },
        {
            id: 2,
            name: 'Michael Chen',
            role: 'Explorer',
            text: 'I\'ve traveled with many agencies, but the attention to detail here is unmatched. The Spiti valley trip exceeded all my expectations.',
            rating: 5,
        },
        {
            id: 3,
            name: 'Emily Davis',
            role: 'Solo Traveler',
            text: 'Safe, reliable, and absolutely beautiful destinations. Kerala was a dream come true with Nature Quest Travel.',
            rating: 4.8,
        },
    ];

    return (
        <section className="testimonial-section">
            <div className="container">
                <div className="testimonial-header">
                    <span className="subtitle-green">Testimonials</span>
                    <h2 className="main-title">What Our Travelers Say</h2>
                </div>

                <div className="testimonial-carousel">
                    {testimonials.map(t => (
                        <div key={t.id} className="testimonial-card">
                            <Quote className="quote-icon" size={40} strokeWidth={1} />
                            <div className="stars-row">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill={i < Math.floor(t.rating) ? "#ffcc00" : "none"}
                                        color="#ffcc00"
                                    />
                                ))}
                            </div>
                            <p className="testimonial-text">"{t.text}"</p>
                            <div className="testimonial-author">
                                <div className="author-info">
                                    <h4>{t.name}</h4>
                                    <span>{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialSection;
