import React from 'react';
import './VideoSection.css';
import { Play } from 'lucide-react';
import videoBg from '../assets/herothree.jpg';

const VideoSection = () => {
    return (
        <section className="video-section-new">
            <div
                className="video-parallax-bg"
                style={{ backgroundImage: `url(${videoBg})` }}
            ></div>
            <div className="video-overlay"></div>
            <div className="container video-content-wrapper">
                <h2 className="video-main-title">
                    Discover The World Through <br /> Our Camera Lens
                </h2>
                <p className="video-description">
                    Take a deep breath and dive into the most beautiful places on earth.
                    Our cinematic tours bring you closer to nature than ever before.
                </p>
                <div className="video-stats-mini">
                    <div className="mini-stat">
                        <span className="mini-num">150+</span>
                        <span className="mini-lab">Virtual Tours</span>
                    </div>
                    <div className="mini-divider"></div>
                    <div className="mini-stat">
                        <span className="mini-num">98%</span>
                        <span className="mini-lab">Happy Ratings</span>
                    </div>
                    <div className="mini-divider"></div>
                    <div className="mini-stat">
                        <span className="mini-num">24/7</span>
                        <span className="mini-lab">Live Support</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoSection;
