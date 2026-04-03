import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, ChevronDown, Mountain, Waves, Trees, Compass, Cloud, Palmtree, Ship, Building2, Menu, X } from 'lucide-react';
import './Navbar.css';
import logoImg from '../logonature.png';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Scrolled state
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            // Progress state
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'mobile-menu-active' : ''}`}>
            <div className="scroll-progress-container">
                <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
            </div>
            <div className="container nav-container">
                <Link to="/" className="logo" onClick={() => setMobileMenuOpen(false)}>
                    <img src={logoImg} alt="Nature Quest" className="logo-img" />
                    <div className="logo-text ntre">
                        <h2>Nature Quest Travel</h2>
                        <span>Explore The World</span>
                    </div>
                </Link>

                <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
                    <li className="mobile-menu-header">
                        <div className="logo">
                            <img src={logoImg} alt="Nature Quest" className="logo-img" />
                        </div>
                        <button className="close-menu" onClick={() => setMobileMenuOpen(false)}>
                            <X size={24} />
                        </button>
                    </li>
                    <li><NavLink to="/" onClick={() => setMobileMenuOpen(false)}>Home </NavLink></li>
                    <li><NavLink to="/about" onClick={() => setMobileMenuOpen(false)}>About Us</NavLink></li>
                    <li className="nav-dropdown">
                        <NavLink to="/destinations">Destinations <ChevronDown size={14} /></NavLink>
                        <ul className="dropdown-menu">
                            <li>
                                <Link to="/destinations/himachal" onClick={() => setMobileMenuOpen(false)}>
                                    <div className="drop-item-wrap">
                                        <div className="drop-icon"><Mountain size={20} /></div>
                                        <div className="drop-text">
                                            <strong>Himachal</strong>
                                            <span>Himalayan Beauty</span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <Link to="/destinations/spiti" onClick={() => setMobileMenuOpen(false)}>
                                    <div className="drop-item-wrap">
                                        <div className="drop-icon"><Cloud size={20} /></div>
                                        <div className="drop-text">
                                            <strong>Spiti</strong>
                                            <span>The Middle Land</span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <Link to="/destinations/ladakh" onClick={() => setMobileMenuOpen(false)}>
                                    <div className="drop-item-wrap">
                                        <div className="drop-icon"><Compass size={20} /></div>
                                        <div className="drop-text">
                                            <strong>Ladakh</strong>
                                            <span>High Passes</span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <Link to="/destinations/kashmir" onClick={() => setMobileMenuOpen(false)}>
                                    <div className="drop-item-wrap">
                                        <div className="drop-icon"><Palmtree size={20} /></div>
                                        <div className="drop-text">
                                            <strong>Kashmir</strong>
                                            <span>Paradise Found</span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <Link to="/destinations/uttrakhand" onClick={() => setMobileMenuOpen(false)}>
                                    <div className="drop-item-wrap">
                                        <div className="drop-icon"><Trees size={20} /></div>
                                        <div className="drop-text">
                                            <strong>Uttrakhand</strong>
                                            <span>Land of Gods</span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <Link to="/destinations/rajasthan" onClick={() => setMobileMenuOpen(false)}>
                                    <div className="drop-item-wrap">
                                        <div className="drop-icon"><Building2 size={20} /></div>
                                        <div className="drop-text">
                                            <strong>Rajasthan</strong>
                                            <span>Royal Heritage</span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <Link to="/destinations/goa" onClick={() => setMobileMenuOpen(false)}>
                                    <div className="drop-item-wrap">
                                        <div className="drop-icon"><Waves size={20} /></div>
                                        <div className="drop-text">
                                            <strong>Goa</strong>
                                            <span>Beach Paradise</span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <Link to="/destinations/kerala" onClick={() => setMobileMenuOpen(false)}>
                                    <div className="drop-item-wrap">
                                        <div className="drop-icon"><Ship size={20} /></div>
                                        <div className="drop-text">
                                            <strong>Kerala</strong>
                                            <span>Serene Waters</span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                        </ul>
                    </li>
                    <li><NavLink to="/tour" onClick={() => setMobileMenuOpen(false)}>Bookings </NavLink></li>
                    <li><NavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</NavLink></li>
                </ul>

                <div className="nav-actions">
                    <Link to="/pay-now" className="btn btn-secondary nav-btn desktop-only">
                        Pay Now <span>→</span>
                    </Link>
                    <button className="menu-toggler" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
