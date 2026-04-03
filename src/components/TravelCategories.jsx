import React from 'react';
import './TravelCategories.css';
import { Mountain, Palmtree, Compass, Tent, Trees, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const TravelCategories = () => {
    const categories = [
        { icon: <Mountain size={32} />, name: "Mountains", count: "12 Tours" },
        { icon: <Palmtree size={32} />, name: "Beaches", count: "08 Tours" },
        { icon: <Compass size={32} />, name: "Adventure", count: "15 Tours" },
        { icon: <Tent size={32} />, name: "Camping", count: "10 Tours" },
        { icon: <Trees size={32} />, name: "Wildlife", count: "06 Tours" },
        { icon: <Camera size={32} />, name: "Sightseeing", count: "20 Tours" }
    ];

    return (
        <section className="travel-categories-section">
            <div className="container">
                <div className="categories-header reveal">
                    <span className="cat-subtitle">Explore by Interest</span>
                    <h2 className="cat-main-title">Choose Your Favorite <br /> Adventure Style</h2>
                </div>

                <div className="categories-grid">
                    {categories.map((cat, index) => (
                        <Link to="/destinations" key={index} className="category-card reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                            <div className="cat-icon-box">
                                {cat.icon}
                            </div>
                            <h3 className="cat-name">{cat.name}</h3>
                            <span className="cat-count">{cat.count}</span>
                            <div className="cat-hover-bg"></div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TravelCategories;
