import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Input from '../ui/Input';
import Button from '../ui/Button';
import './AuthForms.css';

/**
 * Login Form Component
 */
const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [errors, setErrors] = useState({});

    const { login, loading, error } = useAuth();
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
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
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            console.error('Login error:', err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="auth-form fade-in-up">
            <div className="form-header">
                <h2>Welcome Back</h2>
                <p className="text-muted">Sign in to your account</p>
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

            <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                icon="🔒"
            />

            <div className="form-options">
                <label className="checkbox-label">
                    <input
                        type="checkbox"
                        className="neu-checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span>Remember me</span>
                </label>

                <a href="/forgot-password" className="link-primary">
                    Forgot password?
                </a>
            </div>

            <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
            >
                Sign In
            </Button>

            <div className="form-footer">
                <p className="text-muted">
                    Don't have an account?{' '}
                    <a href="/register" className="link-primary font-semibold">
                        Sign up
                    </a>
                </p>
            </div>
        </form>
    );
};

export default LoginForm;
