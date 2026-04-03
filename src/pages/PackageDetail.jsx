import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Clock, MapPin, Star, CheckCircle, XCircle, 
  Calendar, Users, Info, ArrowRight, Phone, 
  ShieldCheck, Image as ImageIcon, Briefcase, Coffee, Car, Navigation, X 
} from 'lucide-react';
import { destinationsData } from '../data/destinationsData';
import './PackageDetail.css';

const PackageDetail = () => {
  const navigate = useNavigate();
  const { slug, packageId } = useParams();
  const [activeTab, setActiveTab] = useState('itinerary');
  const [isRevealed, setIsRevealed] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);
  
  // Find the specific package
  const destination = destinationsData[slug];
  const pkg = destination?.packages.find(p => p.id === parseInt(packageId));

  // Gallery state
  const [mainImage, setMainImage] = useState(pkg?.gallery?.[0] || pkg?.image);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (pkg) {
      setMainImage(pkg.gallery?.[0] || pkg.image);
    }
    // Trigger animation
    setTimeout(() => setIsRevealed(true), 100);
  }, [slug, packageId, pkg]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    data.form_type = "Package Quick Enquiry";
    data.package = pkg.title;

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

  if (!destination || !pkg) {
    return (
      <div className="error-page" style={{ padding: '100px', textAlign: 'center' }}>
        <h2>Package Not Found</h2>
        <Link to="/destinations" className="btn-primary">Back to Destinations</Link>
      </div>
    );
  }

  // Gallery images array
  const galleryImages = pkg.gallery || [pkg.image, destination.heroImage, pkg.image, destination.heroImage];

  return (
    <div className="package-detail-page">
      {/* Hero Section */}
      <section 
        className="pkg-hero"
        style={{ backgroundImage: `url(${pkg.image})` }}
      >
        <div className="pkg-container">
          <div className="pkg-hero-content">
            <div className="pkg-breadcrumbs">
              <Link to="/" style={{color: 'inherit', textDecoration: 'none'}}>Home</Link> / 
              <Link to={`/destinations/${slug}`} style={{color: 'inherit', textDecoration: 'none', margin: '0 5px'}}>{destination.title}</Link> / 
              <span style={{marginLeft: '5px', opacity: 0.7}}>{pkg.title}</span>
            </div>
            <h1>{pkg.title}</h1>
            <div className="pkg-meta-tags">
              <span className="pkg-tag">
                <Clock size={16} /> {pkg.duration}
              </span>
              <span className="pkg-tag">
                <MapPin size={16} /> {pkg.location}
              </span>
              <span className="pkg-tag">
                <Star size={16} fill="#FFD700" color="#FFD700" /> {pkg.rating} Rating
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className={`pkg-container reveal-up ${isRevealed ? 'revealed' : ''}`}>
        
        {/* Left Side: Details */}
        <main className="pkg-main-left">
          
          {/* Gallery Preview */}
          <div className="pkg-gallery-preview">
            <div className="gallery-main">
              <img src={mainImage} alt={pkg.title} className="fade-in" key={mainImage} />
              <button className="view-gallery-btn" onClick={() => setShowLightbox(true)}>
                <ImageIcon size={18} /> View all photos
              </button>
            </div>
            <div className="gallery-thumbs">
              {galleryImages.map((img, index) => (
                <div 
                  key={index} 
                  className={`thumb ${mainImage === img ? 'active' : ''}`}
                  onClick={() => setMainImage(img)}
                >
                  <img src={img} alt={`thumb-${index}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Info Bar */}
          <div className="pkg-quick-info">
            <div className="q-info-item">
              <span className="q-icon"><Navigation size={22} /></span>
              <span className="q-label">Location</span>
              <span className="q-val">{pkg.location}</span>
            </div>
            <div className="q-info-item">
              <span className="q-icon"><Car size={22} /></span>
              <span className="q-label">Transfers</span>
              <span className="q-val">Private</span>
            </div>
            <div className="q-info-item">
              <span className="q-icon"><Coffee size={22} /></span>
              <span className="q-label">Meals</span>
              <span className="q-val">Half Board</span>
            </div>
            <div className="q-info-item">
              <span className="q-icon"><Users size={22} /></span>
              <span className="q-label">Group Size</span>
              <span className="q-val">Max 10</span>
            </div>
          </div>

          <div className="pkg-description-text">
            <h2>Experience Information</h2>
            <p>{pkg.desc}</p>
          </div>

          {/* Tabs */}
          <div className="pkg-tabs">
            <button 
              className={`tab-btn ${activeTab === 'itinerary' ? 'active' : ''}`}
              onClick={() => setActiveTab('itinerary')}
            >
              ITINERARY
            </button>
            <button 
              className={`tab-btn ${activeTab === 'inclusions' ? 'active' : ''}`}
              onClick={() => setActiveTab('inclusions')}
            >
              INCLUSIONS
            </button>
            <button 
              className={`tab-btn ${activeTab === 'exclusions' ? 'active' : ''}`}
              onClick={() => setActiveTab('exclusions')}
            >
              EXCLUSIONS
            </button>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'itinerary' && (
              <div className="itinerary-list">
                {pkg.itinerary?.map((item, index) => (
                  <div key={index} className="day-card">
                    <div className="day-marker"></div>
                    <div className="day-header">
                      <span className="day-num">Day {item.day}</span>
                      <h3 className="day-title">{item.title}</h3>
                    </div>
                    <p className="day-content">{item.activity}</p>
                  </div>
                ))}
                {!pkg.itinerary && (
                  <div className="coming-soon">
                    <Info size={40} color="var(--pkg-accent)" />
                    <p>Detailed day-wise itinerary for this package will be shared shortly after booking or on request.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'inclusions' && (
              <div className="inclusions-area">
                <div className="inc-grid">
                   {pkg.inclusions?.map((inc, i) => (
                    <div key={i} className="inc-item-card">
                       <CheckCircle size={20} color="var(--pkg-accent)" />
                       <span>{inc}</span>
                    </div>
                  ))}
                  {!pkg.inclusions && (
                    <p>Standard inclusions apply. Please check with our agent.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'exclusions' && (
              <div className="exclusions-area">
                 <div className="exc-grid">
                   {pkg.exclusions?.map((exc, i) => (
                    <div key={i} className="exc-item-card">
                       <XCircle size={20} color="#e74c3c" />
                       <span>{exc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Right Side: Sidebar */}
        <aside className="pkg-sidebar">
          
          <div className="booking-card">
            <div className="booking-header">
               <div className="price-tag-large">
                 <span className="amount">{pkg.price}</span>
               </div>
               <div className="rating-badge">
                 <Star size={14} fill="white" /> {pkg.rating}
               </div>
            </div>
            
            <div className="promo-badge">
               <ShieldCheck size={16} /> Best Price Guaranteed
            </div>

            <Link to="/contact" className="btn-book-top" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              BOOK NOW <ArrowRight size={20} />
            </Link>

            <div className="trust-badges">
               <div className="t-badge">
                  <ShieldCheck size={18} />
                  <span>Secure Payments</span>
               </div>
               <div className="t-badge">
                  <Calendar size={18} />
                  <span>Free Cancellation</span>
               </div>
               <div className="t-badge">
                  <Info size={18} />
                  <span>24/7 Support</span>
               </div>
            </div>

            <div className="quick-enquiry">
              <div className="enquiry-title">
                <h3>Quick Enquiry</h3>
                <p>Fill the form to get a custom quote.</p>
              </div>
              <form className="enquiry-form" onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <input type="text" name="name" placeholder="Full Name" required />
                </div>
                <div className="form-row">
                  <input type="email" name="email" placeholder="Email Address" required />
                </div>
                <div className="form-row">
                  <input type="tel" name="phone" placeholder="Phone Number" required />
                </div>
                <div className="form-row">
                  <input type="text" name="city" placeholder="City" required />
                </div>

                <button type="submit">SEND INQUIRY</button>
              </form>
              <div className="whatsapp-help">
                 <p>Need help? Chat with us</p>
                 <a href="https://wa.me/917832811816" className="wa-link">+917832811816</a>
              </div>
            </div>
            
            <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#666' }}>
              <ShieldCheck size={18} color="#27ae60" /> Your data is safe with us.
            </div>
          </div>

          <div className="help-box">
            <h3>Need Expert Help?</h3>
            <p>Talk to our destination specialist to customize this trip just for you.</p>
            <a href="tel:+917832811816" className="call-btn">
               <Phone size={24} style={{marginRight: '12px'}} /> +917832811816
            </a>
          </div>

        </aside>

      </div>

      {/* Lightbox Modal */}
      {showLightbox && (
        <div className="lightbox-overlay" onClick={() => setShowLightbox(false)}>
          <button className="close-lightbox" onClick={() => setShowLightbox(false)}>
            <X size={30} />
          </button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <div className="lightbox-grid">
              {galleryImages.map((img, idx) => (
                <div key={idx} className="lightbox-item">
                  <img src={img} alt={`Gallery ${idx}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PackageDetail;
