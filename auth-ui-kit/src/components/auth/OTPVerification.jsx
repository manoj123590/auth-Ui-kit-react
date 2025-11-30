import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOTP } from '../../hooks/useOTP';
import Input from '../ui/Input';
import Button from '../ui/Button';
import OTPInput from '../ui/OTPInput';
import './AuthForms.css';

/**
 * OTP Verification Component
 */
const OTPVerification = () => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('phone'); // 'phone' or 'verify'
    const [errors, setErrors] = useState({});

    const { sendOTP, verifyOTP, resendOTP, loading, error, countdown, initializeRecaptcha } = useOTP();
    const navigate = useNavigate();

    useEffect(() => {
        // Initialize reCAPTCHA on component mount
        initializeRecaptcha();
    }, [initializeRecaptcha]);

    // Auto-submit when OTP is complete
    useEffect(() => {
        if (otp.length === 6 && step === 'verify') {
            handleVerifyOTP();
        }
    }, [otp]);

    const validatePhoneNumber = () => {
        const newErrors = {};

        // Basic phone number validation (E.164 format)
        if (!phoneNumber) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\+[1-9]\d{1,14}$/.test(phoneNumber)) {
            newErrors.phone = 'Please enter a valid phone number with country code (e.g., +1234567890)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSendOTP = async (e) => {
        e.preventDefault();

        if (!validatePhoneNumber()) {
            return;
        }

        try {
            await sendOTP(phoneNumber);
            setStep('verify');
        } catch (err) {
            console.error('Send OTP error:', err);
        }
    };

    const handleVerifyOTP = async () => {
        try {
            await verifyOTP(otp);
            navigate('/dashboard');
        } catch (err) {
            console.error('Verify OTP error:', err);
            setOtp(''); // Clear OTP on error
        }
    };

    const handleResendOTP = async () => {
        try {
            await resendOTP(phoneNumber);
            setOtp('');
        } catch (err) {
            console.error('Resend OTP error:', err);
        }
    };

    return (
        <div className="auth-form fade-in-up">
            <div className="form-header">
                <h2>Phone Verification</h2>
                <p className="text-muted">
                    {step === 'phone'
                        ? 'Enter your phone number to receive a verification code'
                        : 'Enter the 6-digit code sent to your phone'
                    }
                </p>
            </div>

            {/* reCAPTCHA container (invisible) */}
            <div id="recaptcha-container"></div>

            {error && (
                <div className="error-banner shake">
                    {error}
                </div>
            )}

            {step === 'phone' ? (
                <form onSubmit={handleSendOTP}>
                    <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+1234567890"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        error={errors.phone}
                        icon="📱"
                    />

                    <p className="text-muted" style={{ fontSize: '0.875rem', marginTop: '-0.5rem' }}>
                        Include country code (e.g., +1 for US)
                    </p>

                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        loading={loading}
                    >
                        Send Code
                    </Button>

                    <div className="form-footer">
                        <p className="text-muted">
                            <a href="/login" className="link-primary font-semibold">
                                Back to login
                            </a>
                        </p>
                    </div>
                </form>
            ) : (
                <div>
                    <div className="phone-display">
                        <span className="text-muted">Code sent to:</span>
                        <span className="font-semibold">{phoneNumber}</span>
                        <button
                            type="button"
                            className="link-primary"
                            onClick={() => setStep('phone')}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}
                        >
                            Change
                        </button>
                    </div>

                    <OTPInput
                        value={otp}
                        onChange={setOtp}
                        error={!!error}
                        disabled={loading}
                    />

                    <div className="resend-container">
                        {countdown > 0 ? (
                            <p className="text-muted">
                                Resend code in {countdown}s
                            </p>
                        ) : (
                            <button
                                type="button"
                                className="link-primary font-semibold"
                                onClick={handleResendOTP}
                                disabled={loading}
                                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                            >
                                Resend Code
                            </button>
                        )}
                    </div>

                    <Button
                        variant="primary"
                        fullWidth
                        onClick={handleVerifyOTP}
                        loading={loading}
                        disabled={otp.length !== 6}
                    >
                        Verify Code
                    </Button>
                </div>
            )}
        </div>
    );
};

export default OTPVerification;
