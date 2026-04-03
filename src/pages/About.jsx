import React from 'react';
import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import DestinationsSection from '../components/DestinationsSection';

const About = () => {
    return (
        <div>
            <PageHeader title="About Us" />
            <AboutSection hideButton={true} />
            <DestinationsSection />
        </div>
    );
};

export default About;
