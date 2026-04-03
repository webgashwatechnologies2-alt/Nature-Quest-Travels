import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Himachal.css';
import { Clock, MapPin, Users, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import himachalHeroImg from '../assets/prshr.jpg';
import Himachalimage from '../assets/hmimg.jpg';
import Bliskullu from '../assets/bliskullu.jpg';
import Heavhm from '../assets/heavenhm.jpg';   
import smlimg from '../assets/herothree.jpg'; 
import dishlaa from '../assets/dshand.jpg';

const Himachal = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
        // Scroll Reveal Intersection Observer
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        };
        const observer = new IntersectionObserver(revealCallback, {
            threshold: 0.1
        });
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        revealElements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        data.form_type = "Himachal Inquiry Sidebar";
        data.package = data.package_choice || "Not Selected";

        try {
            const res = await fetch('/send_mail.php', {
                method: 'POST',
                body: JSON.stringify(data),
                headers: { 'Content-Type': 'application/json' }
            });
            const result = await res.json();
            if (result.status === 'success') {
                navigate('/thanks');
            } else {
                navigate('/thanks');
            }
        } catch (err) {
            navigate('/thanks');
        }
    };

    const packages = [
        {
            id: 1,
            title: "Shimla Manali from Delhi Tour",
            duration: "6 Days / 5 Nights",
            location: "Himachal Pradesh",
            price: "Price on Request",
            rating: "4.9",
            image: Himachalimage,
            desc: "Experience the perfect blend of colonial charm in Shimla and snow-capped adventures in Manali. Includes Rohtang Pass visit and river rafting."
        },
        {
            id: 2,
            title: "Blissful Kullu Manali Tour",
            duration: "5 Days / 4 Nights",
            location: "Himachal Pradesh",
            price: "Price on Request",
            rating: "4.8",
            image: Bliskullu,
            desc: "Explore the residence of His Holiness Dalai Lama in Dharamshala and the 'Mini Switzerland of India', Khajjiar near Dalhousie."
        },
        {
            id: 3,
            title: "Heaven Himachal Tour Package",
            duration: "9 Days / 8 Nights",
            location: "Lahaul & Spiti",
            price: "Price on Request",
            rating: "5.0",
            image: Heavhm,
            desc: "A rugged adventure through high-altitude desert, ancient monasteries like Key Gompa, and the world's highest village, Hikkim."
        },
        {
            id: 4,
            title: "Shimla Tour Package",
            duration: "4 Days / 3 Nights",
            location: "Parvati Valley",
            price: "Price on Request",
            rating: "4.7",
            image: smlimg,
            desc: "Unwind by the Parvati River in Kasol and trek to the mystic hot springs of Kheerganga under a starry Himalayan sky."
        },
        {
            id: 5,
            title: "Dharamshala Tour Package",
            duration: "7 Days / 6 Nights",
            location: "Kinnaur",
            price: "Price on Request",
            rating: "4.8",
            image: dishlaa,
            desc: "Witness the magnificent Kinner Kailash peaks, visit Chitkul - the last village of India, and explore the apple orchards of Sangla."
        }
    ];
    return (
        <div className="himachal-page">
            <section
                className="himachal-hero"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url(${himachalHeroImg})`
                }}
            >
                <div className="container">
                    <div className="him-hero-content reveal">
                        <span className="hero-tag">Best Himalayan Experiences</span>
                        <h1>Himachal Pradesh</h1>
                        <div className="him-hero-stats">
                            <div className="h-stat">
                                <strong>500+</strong>
                                <span>Successful Tours</span>
                            </div>
                            <div className="h-divider"></div>
                            <div className="h-stat">
                                <strong>4.9/5</strong>
                                <span>Average Rating</span>
                            </div>
                            <div className="h-divider"></div>
                            <div className="h-stat">
                                <strong>100%</strong>
                                <span>Safety Record</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Destination Overview - NEW PREMIUM SECTION */}
            <section className="dest-overview-section">
                <div className="container">
                    <div className="overview-grid reveal">
                        <div className="ov-item">
                            <div className="ov-icon"><Clock size={24} /></div>
                            <div className="ov-text">
                                <h3>Best Time to Visit</h3>
                                <p>Mar - June & Sept - Nov</p>
                            </div>
                        </div>
                        <div className="ov-item">
                            <div className="ov-icon"><Users size={24} /></div>
                            <div className="ov-text">
                                <h3>Ideal Trip Duration</h3>
                                <p>5 to 10 Days</p>
                            </div>
                        </div>
                        <div className="ov-item">
                            <div className="ov-icon"><Star size={24} /></div>
                            <div className="ov-text">
                                <h3>Top Activities</h3>
                                <p>Trekking, Paragliding, Rafting</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="destination-content-wrap">
                <div className="container">
                    <div className="dest-cards-area">
                        {/* Left: Main Content */}
                        <div className="main-content-column">
                            <div className="filter-header-row reveal">
                                <div className="filter-info">
                                    <h2>Handpicked Experiences <span>(5 Available)</span></h2>
                                    <p>Discover our curated Himachal packages for premium travelers.</p>
                                </div>
                                <div className="filter-btns-wrap">
                                    <button className="f-btn active">All Tours</button>
                                    <button className="f-btn">Adventure</button>
                                    <button className="f-btn">Luxury</button>
                                </div>
                            </div>
                            <div className="packages-grid">
                                {packages.map((pkg, index) => (
                                    <div key={pkg.id} className="package-card-premium reveal">
                                        <div className="p-card-image">
                                            <img src={pkg.image} alt={pkg.title} />
                                            <div className="p-badge-top">
                                                <Star size={14} fill="white" /> {pkg.rating}
                                            </div>
                                            <div className="p-price-tag">
                                                {pkg.price}
                                            </div>
                                            <div className="experience-tag">Premium Choice</div>
                                        </div>
                                        <div className="p-card-body">
                                            <div className="p-body-top">
                                                <div className="p-duration">
                                                    <Clock size={16} /> {pkg.duration}
                                                </div>
                                                <div className="p-loc">
                                                    <MapPin size={16} /> {pkg.location}
                                                </div>
                                            </div>
                                            <h3 className="p-card-title">{pkg.title}</h3>
                                            <p className="p-card-desc">{pkg.desc}</p>

                                            <div className="p-itinerary-preview">
                                                <h4>Premium Inclusions:</h4>
                                                <div className="p-inclusions-grid">
                                                    <div className="inc-item"><CheckCircle2 size={16} /> 4-Star Hotels</div>
                                                    <div className="inc-item"><CheckCircle2 size={16} /> Gourmet Meals</div>
                                                    <div className="inc-item"><CheckCircle2 size={16} /> Private Car</div>
                                                    <div className="inc-item"><CheckCircle2 size={16} /> Local Guide</div>
                                                </div>
                                            </div>
                                            <div className="p-card-footer">
                                                <Link to={`/destinations/himachal/${pkg.id}`} className="btn-book-now" style={{ textDecoration: 'none' }}>View Details</Link>
                                                <Link to={`/contact`} className="btn-view-itinerary" style={{ textDecoration: 'none' }}>Get Free Quote <ArrowRight size={16} /></Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Right: Sidebar */}
                        <aside className="dest-sidebar">
                            <div className="sidebar-widget-premium booking-widget reveal-right">
                                <div className="widget-header">
                                    <h3>Plan Your Trip</h3>
                                    <div className="secure-badge">
                                        <CheckCircle2 size={14} /> SECURE BOOKING
                                    </div>
                                </div>
                                <p>Our travel specialist will customize your trip within 24 hours.</p>
                                <form className="sidebar-form" onSubmit={handleFormSubmit}>
                                    <input type="text" name="name" placeholder="Full Name" required />
                                    <input type="email" name="email" placeholder="Email Address" required />
                                    <input type="tel" name="phone" placeholder="Phone Number" required />
                                    <select name="package_choice">
                                        <option value="">Select Package</option>
                                        {packages.map(p => <option key={p.id} value={p.title}>{p.title}</option>)}
                                    </select>
                                    <button type="submit" className="sidebar-submit">Send Inquiry</button>
                                </form>
                            </div>
                            <div className="sidebar-widget-premium expert-help reveal-right delay-1">
                                <h3>Need Expert Help?</h3>
                                <p>Talk to our Himachal specialist for personal guidance.</p>
                                <div className="contact-small">
                                    <div className="c-item">
                                        <div className="c-icon"><MapPin size={16} /></div>
                                        <span>+917832811816</span>
                                    </div>
                                    <div className="c-item">
                                        <div className="c-icon"><Clock size={16} /></div>
                                        <span>9:00 AM - 9:00 PM</span>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Himachal;
