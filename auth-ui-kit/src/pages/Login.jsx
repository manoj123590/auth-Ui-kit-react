import React from 'react';
import Card from '../components/ui/Card';
import LoginForm from '../components/auth/LoginForm';
import GoogleLoginButton from '../components/auth/GoogleLoginButton';
import './AuthPages.css';

/**
 * Login Page
 */
const Login = () => {
    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>
            </div>

            <div className="auth-container">
                <Card variant="raised" className="auth-card scale-in">
                    <LoginForm />
                    <GoogleLoginButton />
                </Card>
            </div>
        </div>
    );
};

export default Login;
