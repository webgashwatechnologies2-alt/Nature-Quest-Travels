import React from 'react';
import qrImage from '../assets/qrcode.jpeg';

const QRCode = ({ size = 200 }) => {
    return (
        <div className="qr-code-container">
            <img 
                src={qrImage} 
                alt="QR Code for Phone Contact" 
                className="qr-code-image"
                style={{ width: size, height: size }}
            />
        </div>
    );
};

export default QRCode;
