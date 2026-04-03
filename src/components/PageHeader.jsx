import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageHeader.css';
import innerHero from '../assets/hmhero.jpg';

const PageHeader = ({ title }) => {
    return (
        <section className="page-header" style={{ backgroundImage: `url(${innerHero})` }}>
            <div className="page-header-overlay"></div>
            <div className="container page-header-content">
                <h1>{title}</h1>
                <div className="breadcrumbs">
                    <Link to="/">Home</Link>
                    <ChevronRight size={16} />
                    <span>{title}</span>
                </div>
            </div>
        </section>
    );
};

export default PageHeader;
