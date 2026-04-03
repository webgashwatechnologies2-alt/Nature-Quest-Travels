import React from 'react';
import './Footer.css';
import { Facebook, Twitter, Instagram, Linkedin, Send, MapPin, Phone, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import logoImg from '../logonature.png';

const Footer = () => {
    const navigate = useNavigate();

    const handleNewsletterSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        data.form_type = "Newsletter Subscription";
        data.name = "Newsletter Subscriber";

        try {
            const res = await fetch('/send_mail.php', {
                method: 'POST',
                body: JSON.stringify(data),
                headers: { 'Content-Type': 'application/json' }
            });
            const result = await res.json();
            if (result.status === 'success') {
                navigate('/thanks');
                e.target.reset();
            } else {
                navigate('/thanks');
            }
        } catch (err) {
            navigate('/thanks');
        }
    };

    return (
        <footer className="main-footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-col about-col">
                        <div className="footer-logo">
                            <img src={logoImg} alt="Nature Quest" className="footer-logo-img" />
                        </div>
                        <p className="footer-about-text">
                            We are passionate about travel and dedicated to helping you discover the most beautiful places in India. Explore more with us.
                        </p>
                        <div className="footer-social">
                            <a href="https://www.facebook.com/share/1Hq72PuLef/"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                            <a href="https://www.instagram.com/nature_quest_travels?utm_source=qr&igsh=Z2c3cm90M2IzNjUz"><Instagram size={20} /></a>
                            <a href="#"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-col links-col">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/destinations">Destinations</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-col contact-col">
                        <h3>Contact Us</h3>
                        <div className="contact-item">
                            <MapPin size={18} className="footer-contact-icon" />
                            <span>Type-1 block-2 set no. 7. Chakkar. Shimla 171005</span>
                        </div>
                        <div className="contact-item">
                            <Phone size={18} className="footer-contact-icon" />
                            <span>+917832811816</span>
                        </div>
                        <div className="contact-item">
                            <Mail size={18} className="footer-contact-icon" />
                            <span>info@naturequesttravels.com</span>
                        </div>
                    </div>

                    <div className="footer-col newsletter-col">
                        <h3>Newsletter</h3>
                        <p>Subscribe to get updates on new destinations and offers.</p>
                        <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                            <input type="email" name="email" placeholder="Email Address" required />
                            <button className="submit-newsletter" type="submit">
                                <Send size={20} fill="currentColor" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Nature Quest Travel. All Rights Reserved.</p>
                    <div className="bottom-links">
                        <a href="#">Privacy Policy</a>
                        <span>|</span>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
