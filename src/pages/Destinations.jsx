import React from 'react';
import PageHeader from '../components/PageHeader';
import DestinationsSection from '../components/DestinationsSection';

const Destinations = () => {
    return (
        <div>
            <PageHeader title="Destinations" />
            <DestinationsSection />
            {/* Some extra padding to balance out the page visually */}
            <div style={{ paddingBottom: '100px', backgroundColor: 'white' }}></div>
        </div>
    );
};

export default Destinations;
