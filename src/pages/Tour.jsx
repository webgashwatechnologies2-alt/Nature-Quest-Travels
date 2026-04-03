import React from 'react';
import PageHeader from '../components/PageHeader';
import ToursSection from '../components/ToursSection';

const Tour = () => {
    return (
        <div>
            <PageHeader title="Bookings & Tours" />
            <ToursSection />
            <div style={{ paddingBottom: '100px', backgroundColor: 'var(--bg-gray)' }}></div>
        </div>
    );
};

export default Tour;
