import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Home, ArrowRight, MessageSquare, Phone, Smartphone } from 'lucide-react';
import QRCode from '../components/QRCode';
import './Thanks.css';

const Thanks = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="thanks-page">
            {/* Scanner Animation */}
            <div className="scanner-container">
                <div className="scanner-line"></div>
                <div className="scanner-grid"></div>
            </div>
            
            <div className="thanks-container">
                <div className="thanks-card reveal-up">
                    <div className="success-icon">
                        <CheckCircle2 size={80} strokeWidth={1.5} />
                        <div className="scanner-effect"></div>
                    </div>
                    
                    <h1>Thank You For Reaching Out!</h1>
                    <p className="thanks-subtitle">
                        Your inquiry has been successfully received. One of our destination experts will get back to you within 24 hours.
                    </p>

                    <div className="thanks-divider"></div>

                    <div className="next-steps">
                        <h3>What's Next?</h3>
                        <div className="steps-grid">
                            <div className="step-item reveal-up delay-1">
                                <div className="step-num">1</div>
                                <p>Checking availability</p>
                            </div>
                            <div className="step-item reveal-up delay-2">
                                <div className="step-num">2</div>
                                <p>Customizing itinerary</p>
                            </div>
                            <div className="step-item reveal-up delay-3">
                                <div className="step-num">3</div>
                                <p>Sending quote to email</p>
                            </div>
                        </div>
                    </div>

                    <div className="thanks-actions">
                        <Link to="/" className="btn-home reveal-up delay-4">
                            <Home size={18} /> GO TO HOME <ArrowRight size={18} />
                        </Link>
                        
                        <div className="urgent-contact reveal-up delay-4">
                            <p>For urgent assistance, please call us directly:</p>
                            <a href="tel:+917832811816" className="phone-link">
                                <Phone size={16} /> +917832811816
                            </a>
                        </div>

                        {/* QR Code Section */}
                        <div className="qr-section reveal-up delay-4">
                            <h3><Smartphone size={20} /> Scan for Quick Contact</h3>
                            <div className="qr-content">
                                <QRCode size={150} />
                                <div className="qr-info">
                                    <p><strong>Scan to Call</strong></p>
                                    <p>Quick access to our travel experts</p>
                                    <p class="qr-small">+91 78328 11816</p>
                                    <p class="qr-small">Available 9 AM - 9 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Thanks;
