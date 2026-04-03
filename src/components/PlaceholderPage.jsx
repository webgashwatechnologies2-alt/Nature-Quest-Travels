import React from 'react';

const Header = ({ title }) => {
    return (
        <div className="placeholder-page">
            <h1>{title}</h1>
            <p>This is the {title.toLowerCase()} page placeholder.</p>
        </div>
    );
};

export default Header;
