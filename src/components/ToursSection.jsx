import React from 'react';
import './ToursSection.css';
import { MapPin, Clock, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Using actual assets from the project
import himachalImg from '../assets/heronew.jpg';
import spitiImg from '../assets/hmabt.jpg';
import keralaImg from '../assets/kerala.jpg';

const ToursSection = () => {
    const tours = [
        {
            id: 1,
            title: 'Majestic Himachal & Manali Adventure',
            location: 'Himachal Pradesh, India',
            duration: '6 Days 5 Nights',
            price: "Price on Request",
            rating: 4.9,
            reviews: 156,
            img: himachalImg
        },
        {
            id: 2,
            title: 'Spiti Valley High Altitude Expedition',
            location: 'Spiti, Himachal',
            duration: '8 Days 7 Nights',
            price: "Price on Request",
            rating: 4.9,
            reviews: 92,
            img: spitiImg
        },
        {
            id: 3,
            title: 'God\'s Own Country Kerala Escape',
            location: 'Kerala, India',
            duration: '7 Days 6 Nights',
            price: "Price on Request",
            rating: 4.8,
            reviews: 210,
            img: keralaImg
        }
    ];

    return (
        <section className="tours-section-refined">
            <div className="container">
                <div className="tours-header-block">
                    <span className="tours-subtitle-script">Featured Tours</span>
                    <h2 className="tours-main-title">Most Popular Tours</h2>
                </div>

                <div className="tours-grid-modern">
                    {tours.map(tour => (
                        <div key={tour.id} className="tour-card-premium">
                            <div className="tour-img-container">
                                <img src={tour.img} alt={tour.title} />
                                <div className="tour-duration-tag">
                                    <Clock size={14} /> {tour.duration}
                                </div>
                            </div>

                            <div className="tour-info-body">
                                <div className="tour-rating-row">
                                    <div className="rating-pill">
                                        <Star size={14} fill="#fbbf24" color="#fbbf24" />
                                        <span>{tour.rating}</span>
                                    </div>
                                    <span className="reviews-count">({tour.reviews} Reviews)</span>
                                </div>

                                <h3 className="tour-card-title">{tour.title}</h3>

                                <div className="tour-loc-meta">
                                    <MapPin size={16} className="loc-icon-green" />
                                    <span>{tour.location}</span>
                                </div>

                                <div className="tour-card-footer">
                                    <div className="price-tag-group">
                                        <div className="price-val-wrap">
                                            <span className="amount" style={{ fontSize: '1rem', fontWeight: '600' }}>{tour.price}</span>
                                        </div>
                                    </div>

                                    <Link to="/contact" className="tour-book-btn-modern">
                                        Book Now <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ToursSection;
