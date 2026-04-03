import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Calendar, Flag, ChevronDown, ArrowRight, ArrowLeft, Mountain, Palmtree, Trees, Compass, Waves, Ship, CloudIcon, Users, Heart, User, Globe } from 'lucide-react';
import AboutSection from '../components/AboutSection';
import DestinationsSection from '../components/DestinationsSection';
import ToursSection from '../components/ToursSection';
import StatsSection from '../components/StatsSection';
import TestimonialSection from '../components/TestimonialSection';
import WhyChooseUs from '../components/WhyChooseUs';
import HowItWorks from '../components/HowItWorks';
import FAQSection from '../components/FAQSection';
import BlogPreviewSection from '../components/BlogPreviewSection';
import VideoSection from '../components/VideoSection';
import TravelCategories from '../components/TravelCategories';
import CTASection from '../components/CTASection';
import './Home.css';

// Import 5 different background images
import hero1 from '../assets/heronew.jpg';
import hero2 from '../assets/heroimage.jpg';
import hero3 from '../assets/herothree.jpg';
import hero4 from '../assets/herofour.jpg';
import hero5 from '../assets/sam-sand-dunes-jaisalmer-rajasthan-hero.jpg';

const heroImages = [hero1, hero2, hero3, hero4, hero5];

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [bookingValues, setBookingValues] = useState({
        location: 'Destinations',
        time: 'Mar 09 to Mar 15',
        type: 'Family Tour'
    });

    const locations = [
        { label: 'Himachal', icon: <MapPin size={16} /> },
        { label: 'Spiti', icon: <Mountain size={16} /> },
        { label: 'Ladakh', icon: <CloudIcon size={16} /> },
        { label: 'Kashmir', icon: <Palmtree size={16} /> },
        { label: 'Uttrakhand', icon: <Trees size={16} /> },
        { label: 'Rajasthan', icon: <Compass size={16} /> },
        { label: 'Goa', icon: <Waves size={16} /> },
        { label: 'Kerala', icon: <Ship size={16} /> }
    ];

    const timePeriods = [
        { label: 'Mar 09 to Mar 15', icon: <Calendar size={16} /> },
        { label: 'Mar 16 to Mar 22', icon: <Calendar size={16} /> },
        { label: 'Mar 23 to Mar 29', icon: <Calendar size={16} /> },
        { label: 'Apr 01 to Apr 07', icon: <Calendar size={16} /> }
    ];
    const tourTypes = [
        { label: 'Family Tour', icon: <Users size={16} /> },
        { label: 'Honeymoon', icon: <Heart size={16} /> },
        { label: 'Adventure', icon: <Compass size={16} /> },
        { label: 'Solo Tour', icon: <User size={16} /> },
        { label: 'Group Tour', icon: <Globe size={16} /> }
    ];

    // Close dropdowns on outside click
    useEffect(() => {
        const handleClickOutside = () => setActiveDropdown(null);
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);

    const toggleDropdown = (e, index) => {
        e.stopPropagation();
        setActiveDropdown(activeDropdown === index ? null : index);
    };

    const handleSelect = (category, value) => {
        setBookingValues(prev => ({ ...prev, [category]: value }));
        setActiveDropdown(null);
    };

    // Auto-scroll effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % heroImages.length);
        }, 5000); // 5 seconds
  
        return () => clearInterval(interval);
    }, []);

    // Scroll Reveal Intersection Observer
    useEffect(() => {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Once revealed, no need to observe again
                    observer.unobserve(entry.target);
                }
            });
        };

        const observer = new IntersectionObserver(revealCallback, {
            threshold: 0.15
        });

        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        revealElements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % heroImages.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prevSlide) => (prevSlide === 0 ? heroImages.length - 1 : prevSlide - 1));
    };

    return (
        <div className="home-wrapper">
            {/* Hero Section */}
            <section
                className="hero-section"
                style={{
                    backgroundImage: `url(${heroImages[currentSlide]})`,
                    transition: 'background-image 0.8s ease-in-out'
                }}
            >
                <div className="hero-overlay-dark"></div>

                {/* Left Vertical Social Sidebar */}
                <div className="hero-social-sidebar">
                    <div className="social-line top-line"></div>
                    <a href="https://www.facebook.com/share/1Hq72PuLef/" className="social-icon"><Facebook size={14} /></a>
                    <a href="#" className="social-icon"><Twitter size={14} /></a>
                    <a href="https://www.instagram.com/nature_quest_travels?utm_source=qr&igsh=Z2c3cm90M2IzNjUz" className="social-icon"><Instagram size={14} /></a>
                    <a href="#" className="social-icon"><Linkedin size={14} /></a>
                    <div className="social-line bottom-line"></div>
                </div>

                <div className="container hero-content-new">
                    <div className="hero-text-area">
                        <span className="subtitle-new">Experience Unmatched Delight With Us.</span>
                        <h2 className="title-new">Where Exceptional <br /> Memories Begin</h2>
                        <p className="desc-new">
                            Experience the beauty of nature with our curated travel packages. From mountain treks to beach escapes, we provide unforgettable journeys tailored just for you.
                        </p>
                        <div className="hero-btns-new">
                            <Link to="/destinations" className="hero-btn-primary">
                                <span>Explore Tours</span>
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/contact" className="hero-btn-secondary">
                                <span>Contact Us</span>
                                <Users size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Booking Bar Bottom */}
                    
                    {/* <div className="booking-bar-wrapper">
                        <div className="booking-bar">
                            <div className={`booking-item ${activeDropdown === 0 ? 'active' : ''}`} onClick={(e) => toggleDropdown(e, 0)}>
                                <div className="booking-icon-wrapper">
                                    <MapPin size={22} strokeWidth={1.5} />
                                </div>
                                <div className="booking-text">
                                    <span className="booking-label">Location</span>
                                    <div className="booking-value-wrap">
                                        <span className="booking-value">{bookingValues.location}</span>
                                        <ChevronDown size={14} className="dropdown-icon" />
                                    </div>
                                </div>
                                {activeDropdown === 0 && (
                                    <div className="booking-dropdown">
                                        <div className="dropdown-grid">
                                            {locations.map(loc => (
                                                <div key={loc.label} className="dropdown-opt" onClick={() => handleSelect('location', loc.label)}>
                                                    <span className="opt-icon">{loc.icon}</span>
                                                    <span className="opt-label">{loc.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="booking-divider"></div>

                            <div className={`booking-item ${activeDropdown === 1 ? 'active' : ''}`} onClick={(e) => toggleDropdown(e, 1)}>
                                <div className="booking-icon-wrapper">
                                    <Calendar size={22} strokeWidth={1.5} />
                                </div>
                                <div className="booking-text">
                                    <span className="booking-label">Time Period</span>
                                    <div className="booking-value-wrap">
                                        <span className="booking-value">{bookingValues.time}</span>
                                        <ChevronDown size={14} className="dropdown-icon" />
                                    </div>
                                </div>
                                {activeDropdown === 1 && (
                                    <div className="booking-dropdown">
                                        {timePeriods.map(time => (
                                            <div key={time.label} className="dropdown-opt" onClick={() => handleSelect('time', time.label)}>
                                                <span className="opt-icon">{time.icon}</span>
                                                <span className="opt-label">{time.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="booking-divider"></div>

                            <div className={`booking-item ${activeDropdown === 2 ? 'active' : ''}`} onClick={(e) => toggleDropdown(e, 2)}>
                                <div className="booking-icon-wrapper">
                                    <Flag size={22} strokeWidth={1.5} />
                                </div>
                                <div className="booking-text">
                                    <span className="booking-label">Tour Type</span>
                                    <div className="booking-value-wrap">
                                        <span className="booking-value">{bookingValues.type}</span>
                                        <ChevronDown size={14} className="dropdown-icon" />
                                    </div>
                                </div>
                                {activeDropdown === 2 && (
                                    <div className="booking-dropdown">
                                        <div className="dropdown-grid">
                                            {tourTypes.map(type => (
                                                <div key={type.label} className="dropdown-opt" onClick={() => handleSelect('type', type.label)}>
                                                    <span className="opt-icon">{type.icon}</span>
                                                    <span className="opt-label">{type.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button className="book-btn-green">Search Now</button>
                        </div>
                    </div> */}
                </div>

                {/* Right Vertical Slider Navigation */}
                <div className="hero-slider-nav">
                    <button className="slider-nav-btn" onClick={prevSlide}><ArrowLeft size={20} strokeWidth={1.5} /></button>
                    <button className="slider-nav-btn" onClick={nextSlide}><ArrowRight size={20} strokeWidth={1.5} /></button>
                </div>
            </section>

            <div className="reveal">
                <TravelCategories />
            </div>
            <div className="reveal">
                <AboutSection />
            </div>
            <div className="reveal">
                <DestinationsSection />
            </div>
            <div className="reveal">
                <WhyChooseUs />
            </div>
            <div className="reveal">
                <HowItWorks />
            </div>
            <div className="reveal">
                <VideoSection />
            </div>
            <div className="reveal">
                <ToursSection />
            </div>
            <div className="reveal">
                <StatsSection />
            </div>
            <div className="reveal">
                <TestimonialSection />
            </div>
            <div className="reveal">
                <FAQSection />
            </div>
            <div className="reveal">
                <BlogPreviewSection />
            </div>
            <div className="reveal">
                <CTASection />
            </div>
        </div>
    );
};

export default Home;
