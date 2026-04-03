import React from 'react';
import './CTASection.css';
import { Mail, ArrowRight } from 'lucide-react';

const CTASection = () => {
    return (
        <section className="cta-section">
            <div className="container cta-container">
                <div className="cta-content">
                    <span className="cta-subtitle">Get The Latest Travel Updates</span>
                    <h2 className="cta-title">Ready To Explore The World? <br /> Subscribe To Our Newsletter!</h2>
                </div>
                <div className="cta-form-wrapper">
                    <form className="cta-form">
                        <div className="input-group">
                            <Mail className="mail-icon" size={20} />
                            <input type="email" placeholder="Enter Your Email Address" required />
                        </div>
                        <button type="submit" className="cta-submit-btn">
                            Subscribe Now <ArrowRight size={20} />
                        </button>
                    </form>
                </div>
            </div>

            {/* Abstract Background Elements */}
            <div className="cta-blob-1"></div>
            <div className="cta-blob-2"></div>
        </section>
    );
};

export default CTASection;
