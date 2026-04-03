import { MapPin, Phone, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ContactSection.css';

const ContactSection = () => {
    const navigate = useNavigate();

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        data.form_type = "Global Contact Form";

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
                console.warn('Mail sending failed on server, but navigating to thanks for UX.');
                navigate('/thanks');
            }
        } catch (err) {
            console.error('Fetch error:', err);
            navigate('/thanks');
        }
    };

    return (
        <section className="contact-section">
            <div className="container contact-container">

                <div className="contact-info">
                    <span className="section-subtitle">Contact Us</span>
                    <h2 className="section-title">Get In Touch With Us</h2>
                    <p className="contact-desc">
                        If you have any questions about our tours or need assistance with your bookings, please feel free to reach out to our dedicated travel support team. We're here to help you out!
                    </p>

                    <div className="info-cards">
                        <div className="info-card">
                            <div className="icon-box">
                                <MapPin size={24} />
                            </div>
                            <div className="info-text">
                                <h3>Our Location</h3>
                                <p>type-1 block-2 set no. 7. Chakkar. <br />  Shimla (H.P) 171005</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="icon-box">
                                <Phone size={24} />
                            </div>
                            <div className="info-text">
                                <h3>Phone Number</h3>
                                <p>+917832811816</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="icon-box">
                                <Mail size={24} />
                            </div>
                            <div className="info-text">
                                <h3>Email Address</h3>
                                <p>info@naturequesttravels.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <h3>Send Us A Message</h3>
                    <form className="contact-form" onSubmit={handleFormSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <input type="text" name="name" placeholder="Your Name" required />
                            </div>
                            <div className="form-group">
                                <input type="email" name="email" placeholder="Your Email" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <input type="text" name="subject" placeholder="Subject" required />
                        </div>

                        <div className="form-group">
                            <textarea name="message" rows="5" placeholder="Write Your Message Here..." required></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary submit-btn">Send Message <span>→</span></button>
                    </form>
                </div>

            </div>
        </section>
    );
};

export default ContactSection;
