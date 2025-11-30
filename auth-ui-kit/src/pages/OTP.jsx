import React from 'react';
import Card from '../components/ui/Card';
import OTPVerification from '../components/auth/OTPVerification';
import './AuthPages.css';

/**
 * OTP Page
 */
const OTP = () => {
    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>
            </div>

            <div className="auth-container">
                <Card variant="raised" className="auth-card scale-in">
                    <OTPVerification />
                </Card>
            </div>
        </div>
    );
};

export default OTP;
