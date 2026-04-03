import React from 'react';
import { Link } from 'react-router-dom';
import './DestinationsSection.css';
import { ArrowRight } from 'lucide-react';

// Use available assets
import parisImg from '../assets/heronew.jpg';
import santoriniImg from '../assets/hmabt.jpg';
import swissImg from '../assets/ladakh.jpg';
import dest1 from '../assets/kashmir.jpg';
import dest2 from '../assets/uk.jpg';
import dest3 from '../assets/rajsthan.jpg';
import goa from '../assets/goa.jpg';
import Kerala from '../assets/kerala.jpg';

const DestinationsSection = () => {
    const destinations = [
        { id: 1, name: 'Himachal', slug: 'himachal', img: parisImg, tours: '05 Packages' },
        { id: 2, name: 'Spiti', slug: 'spiti', img: santoriniImg, tours: '03 Packages' },
        { id: 3, name: 'Ladakh', slug: 'ladakh', img: swissImg, tours: '03 Packages' },
        { id: 4, name: 'Kashmir', slug: 'kashmir', img: dest1, tours: '03 Packages' },
        { id: 5, name: 'Uttrakhand', slug: 'uttrakhand', img: dest2, tours: '03 Packages' },
        { id: 6, name: 'Rajasthan', slug: 'rajasthan', img: dest3, tours: '03 Packages' },
        { id: 7, name: 'Goa', slug: 'goa', img: goa, tours: '03 Packages' },
        { id: 8, name: 'Kerala', slug: 'kerala', img: Kerala, tours: '03 Packages' },
    ];

    const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);

    React.useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Double the list for infinite scroll effect only on desktop
    const displayDestinations = isMobile ? destinations : [...destinations, ...destinations];

    return (
        <section className="destinations-section-full">
            <div className="container-header">
                <div className="section-header-centered">
                    <span style={{marginTop: '5%'}} className="section-subtitle-green">Top Destination</span>
                    <h2 className="section-title-bold">Popular Destination</h2>
                </div>
            </div>

            <div className="destinations-carousel-wrapper">
                <div className="destinations-scroll-track">
                    {displayDestinations.map((dest, index) => (
                        <Link to={`/destinations/${dest.slug}`} key={`${dest.id}-${index}`} className="dest-card-new">
                            <div className="dest-image-box">
                                <img src={dest.img} alt={dest.name} />
                                <div className="card-overlay-gradient"></div>

                                <div className="dest-badge">
                                    {dest.tours}
                                </div>

                                <div className="dest-card-content">
                                    <h3 className="dest-name-title">{dest.name}</h3>
                                    <div className="dest-arrow-btn">
                                        <ArrowRight size={20} className="arrow-icon-green" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DestinationsSection;
