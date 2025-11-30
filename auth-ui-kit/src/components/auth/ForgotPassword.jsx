import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Input from '../ui/Input';
import Button from '../ui/Button';
import './AuthForms.css';

/**
 * Forgot Password Component
 */
const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const { resetPassword, loading, error } = useAuth();

    const validateForm = () => {
        const newErrors = {};

        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            await resetPassword(email);
            setSubmitted(true);
        } catch (err) {
            console.error('Password reset error:', err);
        }
    };

    if (submitted) {
        return (
            <div className="auth-form fade-in-up">
                <div className="success-message">
                    <div className="success-icon">✓</div>
                    <h2>Check Your Email</h2>
                    <p className="text-muted">
                        We've sent password reset instructions to <strong>{email}</strong>
                    </p>
                    <p className="text-muted" style={{ fontSize: '0.875rem', marginTop: '1rem' }}>
                        Didn't receive the email? Check your spam folder or{' '}
                        <button
                            type="button"
                            className="link-primary"
                            onClick={() => setSubmitted(false)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                            try again
                        </button>
                    </p>
                </div>

                <div className="form-footer" style={{ marginTop: '2rem' }}>
                    <a href="/login" className="link-primary font-semibold">
                        Back to login
                    </a>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="auth-form fade-in-up">
            <div className="form-header">
                <h2>Reset Password</h2>
                <p className="text-muted">
                    Enter your email address and we'll send you instructions to reset your password
                </p>
            </div>

            {error && (
                <div className="error-banner shake">
                    {error}
                </div>
            )}

            <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                icon="📧"
            />

            <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
            >
                Send Reset Link
            </Button>

            <div className="form-footer">
                <a href="/login" className="link-primary font-semibold">
                    Back to login
                </a>
            </div>
        </form>
    );
};

export default ForgotPassword;
