import React from 'react';
import './AboutSection.css';
import { Briefcase, Mountain, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Using new high-quality assets
import parisImg from '../assets/prshr.jpg';
import santoriniImg from '../assets/nnt.jpg';
import swissImg from '../assets/hmabt.jpg';

const AboutSection = ({ hideButton = false }) => {
    return (
        <section className="about-section">
            <div className="container about-container-new">
                {/* Left Side: Dynamic Image Grid */}
                <div className="about-images-grid">
                    <div className="image-large floating">
                        <img src={parisImg} alt="Paris Eiffel Tower" className="img-fluid rounded-lg" />
                    </div>
                    <div className="images-stacked">
                        <div className="image-small shift-top">
                            <img src={santoriniImg} alt="Santorini Oia" className="img-fluid rounded-lg" />
                        </div>
                        <div className="image-small shift-bottom">
                            <img src={swissImg} alt="Swiss Alps Poster" className="img-fluid rounded-lg" />
                        </div>
                    </div>
                </div>

                {/* Right Side: Professional Content Area */}
                <div className="about-content-new">
                    <span className="about-subtitle-script">Why Choose Us</span>
                    <h2 className="about-title-large">Amazing Featured Tour <br /> Package The World</h2>

                    <p className="about-description-text">
                        At Nature Quest Travel, we believe in the transformative power of discovery. As avid explorers ourselves, we understand the desire to uncover the hidden gems of the world with reliability and professional excellence.
                    </p>

                    <div className="about-features-list">
                        {/* Feature 1: Safety */}
                        <div className="feature-item-box">
                            <div className="feature-icon-circle">
                                <div className="icon-inner">
                                    <Briefcase size={24} strokeWidth={1.5} />
                                </div>
                                <svg className="progress-svg" viewBox="0 0 100 100">
                                    <circle className="progress-bg" cx="50" cy="50" r="45" />
                                    <circle className="progress-bar bar-80" cx="50" cy="50" r="45" />
                                </svg>
                            </div>
                            <div className="feature-text-group">
                                <h4 className="feature-item-title">Safety First Always</h4>
                                <div className="feature-divider-vert"></div>
                                <p className="feature-item-desc">We believe in the power of travel As avid explorer.</p>
                            </div>
                        </div>

                        {/* Feature 2: Adventure */}
                        <div className="feature-item-box">
                            <div className="feature-icon-circle">
                                <div className="icon-inner">
                                    <Mountain size={24} strokeWidth={1.5} />
                                </div>
                                <svg className="progress-svg" viewBox="0 0 100 100">
                                    <circle className="progress-bg" cx="50" cy="50" r="45" />
                                    <circle className="progress-bar bar-65" cx="50" cy="50" r="45" />
                                </svg>
                            </div>
                            <div className="feature-text-group">
                                <h4 className="feature-item-title">Adventure Climbing</h4>
                                <div className="feature-divider-vert"></div>
                                <p className="feature-item-desc">We believe in the power of travel As avid explorer.</p>
                            </div>
                        </div>
                    </div>

                    {!hideButton && (
                        <div className="about-action-area">
                            <Link to="/about" className="about-explore-glow-btn">
                                Explore More <ArrowRight size={18} />
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </section >
    );
};

export default AboutSection;
