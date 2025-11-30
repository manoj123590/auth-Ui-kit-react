import React from 'react';
import Card from '../components/ui/Card';
import RegisterForm from '../components/auth/RegisterForm';
import GoogleLoginButton from '../components/auth/GoogleLoginButton';
import './AuthPages.css';

/**
 * Register Page
 */
const Register = () => {
    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>
            </div>

            <div className="auth-container">
                <Card variant="raised" className="auth-card scale-in">
                    <RegisterForm />
                    <GoogleLoginButton />
                </Card>
            </div>
        </div>
    );
};

export default Register;
