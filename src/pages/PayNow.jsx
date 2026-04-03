import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Banknote, ShieldCheck, CheckCircle2, ChevronRight, TabletSmartphone, ArrowRight, User, Mail, Phone, MapPin, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import './PayNow.css';

// Using the generated premium banner
import paymentBanner from '../assets/payment_premium_banner_1774333150020.png';
import qrCodeImg from '../assets/qrcode.jpeg';

const PayNow = () => {
    const navigate = useNavigate();
    const [activeMethod, setActiveMethod] = useState('upi');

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
        data.form_type = "Secure Payment Payer Inquiry";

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

    return (
        <div className="pay-now-page">
            <PageHeader title="Complete Secure Payment" />

            <section className="payment-body-section">
                <div className="container">
                    
                    <div className="payment-top-row reveal">
                        <div className="security-banner-card">
                            <img src={paymentBanner} alt="Security Banner" className="banner-img" />
                            <div className="banner-text-overlay">
                                <h2>Secure Multi-Method Billing Portal</h2>
                                <p>Encrypted by 256-bit SSL protocol for your security.</p>
                            </div>
                        </div>
                    </div>

                    <div className="payment-grid-layout">
                        
                        {/* Main Interaction Area: Details + Tabs */}
                        <div className="main-billing-area reveal">
                            
                            {/* Section 1: Customer Details */}
                            <div className="billing-card details-form-card">
                                <div className="card-header">
                                    <div className="header-icon"><User size={20} /></div>
                                    <h3>Step 1: Payer Information</h3>
                                </div>
                                <form className="billing-form-grid" onSubmit={handleFormSubmit}>
                                    <div className="form-item">
                                        <label>Full Customer Name</label>
                                        <div className="input-wrap">
                                            <input type="text" name="name" placeholder="Name as per Govt ID" required />
                                        </div>
                                    </div>
                                    <div className="form-item">
                                        <label>Email Address</label>
                                        <div className="input-wrap">
                                            <input type="email" name="email" placeholder="For instant receipt" required />
                                        </div>
                                    </div>
                                    <div className="form-item">
                                        <label>Mobile Number</label>
                                        <div className="input-wrap">
                                            <input type="tel" name="phone" placeholder="+91" required />
                                        </div>
                                    </div>
                                    <div className="form-item">
                                        <label>City</label>
                                        <div className="input-wrap">
                                            <input type="text" name="city" placeholder="Your City" required />
                                        </div>
                                    </div>
                                    <div className="form-item" style={{ gridColumn: 'span 2' }}>
                                        <label>Payment Amount (INR)</label>
                                        <div className="input-wrap amount-wrap">
                                            <span className="currency">₹</span>
                                            <input type="number" name="amount" placeholder="Enter amount" required />
                                        </div>
                                    </div>
                                    <div style={{ gridColumn: 'span 2', marginTop: '20px' }}>
                                        <button type="submit" className="sidebar-submit" style={{ width: '100%', padding: '20px' }}>PROCEED TO PAY</button>
                                    </div>
                                </form>
                            </div>

                            {/* Section 2: Method Selector */}
                            <div className="billing-card methods-card">
                                <div className="card-header">
                                    <div className="header-icon"><CreditCard size={20} /></div>
                                    <h3>Step 2: Choose Payment Method</h3>
                                </div>
                                
                                <div className="method-tabs-nav">
                                    <button 
                                        className={`m-tab ${activeMethod === 'upi' ? 'active' : ''}`}
                                        onClick={() => setActiveMethod('upi')}
                                    >
                                        <div className="m-icon"><Smartphone size={24} /></div>
                                        <div className="m-info">
                                            <strong>UPI / QR Scan</strong>
                                            <span>Instant Confirmation</span>
                                        </div>
                                    </button>
                                    <button 
                                        className={`m-tab ${activeMethod === 'bank' ? 'active' : ''}`}
                                        onClick={() => setActiveMethod('bank')}
                                    >
                                        <div className="m-icon"><Banknote size={24} /></div>
                                        <div className="m-info">
                                            <strong>Net Banking / Transfer</strong>
                                            <span>Direct NEFT/IMPS</span>
                                        </div>
                                    </button>
                                    <button 
                                        className={`m-tab ${activeMethod === 'card' ? 'active' : ''}`}
                                        onClick={() => setActiveMethod('card')}
                                    >
                                        <div className="m-icon"><CreditCard size={24} /></div>
                                        <div className="m-info">
                                            <strong>Credit / Debit Card</strong>
                                            <span>Mastercard, Visa</span>
                                        </div>
                                    </button>
                                </div>

                                <div className="method-instruction-pane">
                                    {activeMethod === 'upi' && (
                                        <div className="method-body upi-body">
                                            <div className="qr-box-premium">
                                                <div className="qr-wrapper">
                                                   <img src={qrCodeImg} alt="QR Code" className="qr-image-display" />
                                                   <div className="qr-title">SCAN TO PAY</div>
                                                </div>
                                                <div className="upi-data">
                                                    <div className="d-item"><strong>UPI ID:</strong> <span>ns2700074-1@okhdfcbank</span></div>
                                                    <div className="d-item"><strong>Merchant:</strong> <span>Nature Quest Travel Pvt Ltd</span></div>
                                                </div>
                                            </div>
                                            <div className="instruction-footer">
                                                <Info size={16} /> <span>Scan using GPay, PhonePe, or Paytm and send us a screenshot.</span>
                                            </div>
                                        </div>
                                    )}

                                    {activeMethod === 'bank' && (
                                        <div className="method-body bank-body">
                                            <div className="bank-details-premium">
                                                <div className="b-row"><span>Account Name:</span> <strong>HARISH VERMA</strong></div>
                                                <div className="b-row"><span>Bank Name:</span> <strong> UCO BANK</strong></div>
                                                <div className="b-row"><span>Account Number:</span> <strong>15550110048740</strong></div>
                                                <div className="b-row"><span>IFSC Code:</span> <strong>UCBA0001555</strong></div>
                                                 <div className="b-row"><span>Account Type:</span> <strong>Saving account</strong></div>
                                                <div className="b-row"><span>Branch:</span> <strong>HPMIDC  Shimla</strong></div>
                                            </div>
                                            <div className="instruction-footer">
                                                <ShieldCheck size={16} /> <span>IMPS/NEFT transfers are reflected within 2 hours.</span>
                                            </div>
                                        </div>
                                    )}

                                    {activeMethod === 'card' && (
                                        <div className="method-body card-body">
                                            <div className="card-processor-box">
                                                <div className="secure-overlay">
                                                    <ShieldCheck size={40} color="var(--primary)" />
                                                    <h4>Online Card Processing</h4>
                                                    <p>Our secure card processor is currently under scheduled maintenance. <strong>Please use UPI or Bank Transfer</strong> for instant payment.</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right: Summary Sidebar */}
                        <aside className="billing-sidebar">
                            <div className="sidebar-static-card reveal-right">
                                <h3>Trust & Security</h3>
                                <div className="trust-badges-grid">
                                    <div className="t-badge"><ShieldCheck size={28} /> <span>SSL Secure</span></div>
                                    <div className="t-badge"><CheckCircle2 size={28} /> <span>Verified Merchant</span></div>
                                    <div className="t-badge"><CreditCard size={28} /> <span>Multi-currency</span></div>
                                </div>
                                <div className="itinerary-support">
                                    <h4>Booking Support</h4>
                                    <div className="s-item"><Phone size={16} /> +917832811816</div>
                                    <div className="s-item"><Mail size={16} /> booking@naturequest.com</div>
                                    <div className="s-item"><MapPin size={16} /> Shimla, H.P, India</div>
                                </div>
                            </div>

                            <div className="important-notice reveal-right delay-1">
                                <h4>Important Notes</h4>
                                <ul>
                                    <li>Always include your phone number in payment remarks.</li>
                                    <li>Confirm availability with our team before transferring.</li>
                                    <li>Keep your screenshot for reference.</li>
                                </ul>
                            </div>
                        </aside>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default PayNow;
