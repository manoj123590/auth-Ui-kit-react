import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Input from '../ui/Input';
import Button from '../ui/Button';
import './AuthForms.css';

/**
 * Register Form Component
 */
const RegisterForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [errors, setErrors] = useState({});

    const { register, loading, error } = useAuth();
    const navigate = useNavigate();

    const handleChange = (field) => (e) => {
        setFormData({ ...formData, [field]: e.target.value });
    };

    const getPasswordStrength = (password) => {
        if (!password) return { strength: 0, label: '' };

        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z\d]/.test(password)) strength++;

        const labels = ['Weak', 'Fair', 'Good', 'Strong'];
        return { strength, label: labels[strength - 1] || 'Weak' };
    };

    const passwordStrength = getPasswordStrength(formData.password);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!acceptTerms) {
            newErrors.terms = 'You must accept the terms and conditions';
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
            await register(formData.email, formData.password, formData.name);
            navigate('/dashboard');
        } catch (err) {
            console.error('Registration error:', err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="auth-form fade-in-up">
            <div className="form-header">
                <h2>Create Account</h2>
                <p className="text-muted">Sign up to get started</p>
            </div>

            {error && (
                <div className="error-banner shake">
                    {error}
                </div>
            )}

            <Input
                label="Full Name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange('name')}
                error={errors.name}
                icon="👤"
            />

            <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange('email')}
                error={errors.email}
                icon="📧"
            />

            <div>
                <Input
                    label="Password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange('password')}
                    error={errors.password}
                    icon="🔒"
                />

                {formData.password && (
                    <div className="password-strength fade-in">
                        <div className="strength-bar">
                            <div
                                className={`strength-fill strength-${passwordStrength.strength}`}
                                style={{ width: `${(passwordStrength.strength / 4) * 100}%` }}
                            />
                        </div>
                        <span className="strength-label">{passwordStrength.label}</span>
                    </div>
                )}
            </div>

            <Input
                label="Confirm Password"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange('confirmPassword')}
                error={errors.confirmPassword}
                icon="🔒"
            />

            <div className="form-options">
                <label className="checkbox-label">
                    <input
                        type="checkbox"
                        className="neu-checkbox"
                        checked={acceptTerms}
                        onChange={(e) => setAcceptTerms(e.target.checked)}
                    />
                    <span>
                        I accept the{' '}
                        <a href="/terms" className="link-primary">
                            Terms and Conditions
                        </a>
                    </span>
                </label>
                {errors.terms && (
                    <span className="error-text">{errors.terms}</span>
                )}
            </div>

            <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
            >
                Create Account
            </Button>

            <div className="form-footer">
                <p className="text-muted">
                    Already have an account?{' '}
                    <a href="/login" className="link-primary font-semibold">
                        Sign in
                    </a>
                </p>
            </div>
        </form>
    );
};

export default RegisterForm;
