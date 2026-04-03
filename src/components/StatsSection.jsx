import React from 'react';
import './StatsSection.css';
import { Users, Map, Globe, Award } from 'lucide-react';

const StatsSection = () => {
    const stats = [
        { id: 1, icon: <Globe size={40} strokeWidth={1.5} />, count: '500+', label: 'Destinations' },
        { id: 2, icon: <Users size={40} strokeWidth={1.5} />, count: '12k+', label: 'Happy Travelers' },
        { id: 3, icon: <Map size={40} strokeWidth={1.5} />, count: '250+', label: 'Tour Guides' },
        { id: 4, icon: <Award size={40} strokeWidth={1.5} />, count: '15+', label: 'Travel Awards' },
    ];

    return (
        <section className="stats-section">
            <div className="container stats-container">
                {stats.map(stat => (
                    <div key={stat.id} className="stat-item">
                        <div className="stat-icon-wrap">
                            {stat.icon}
                        </div>
                        <div className="stat-text">
                            <h3 className="stat-count">{stat.count}</h3>
                            <p className="stat-label">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StatsSection;
