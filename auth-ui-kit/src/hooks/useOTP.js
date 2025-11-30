import { useState, useEffect, useCallback } from 'react';
import {
    RecaptchaVerifier,
    signInWithPhoneNumber,
    PhoneAuthProvider,
    signInWithCredential
} from 'firebase/auth';
import { auth } from '../config/firebase';

/**
 * Custom hook for OTP (Phone) authentication
 * Provides methods for sending and verifying OTP codes
 */
export const useOTP = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [verificationId, setVerificationId] = useState(null);
    const [countdown, setCountdown] = useState(0);
    const [recaptchaVerifier, setRecaptchaVerifier] = useState(null);

    // Countdown timer for resend OTP
    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    /**
     * Initialize reCAPTCHA verifier
     * @param {string} containerId - ID of the container element for reCAPTCHA
     */
    const initializeRecaptcha = useCallback((containerId = 'recaptcha-container') => {
        if (!recaptchaVerifier) {
            const verifier = new RecaptchaVerifier(auth, containerId, {
                size: 'invisible',
                callback: () => {
                    // reCAPTCHA solved
                },
                'expired-callback': () => {
                    setError('reCAPTCHA expired. Please try again.');
                }
            });
            setRecaptchaVerifier(verifier);
            return verifier;
        }
        return recaptchaVerifier;
    }, [recaptchaVerifier]);

    /**
     * Send OTP to phone number
     * @param {string} phoneNumber - Phone number in E.164 format (e.g., +1234567890)
     * @returns {Promise<void>}
     */
    const sendOTP = async (phoneNumber) => {
        try {
            setLoading(true);
            setError(null);

            // Initialize reCAPTCHA if not already done
            const verifier = initializeRecaptcha();

            // Send OTP
            const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, verifier);

            setVerificationId(confirmationResult.verificationId);
            setCountdown(60); // 60 seconds countdown for resend
            setLoading(false);

            return confirmationResult;
        } catch (err) {
            setError(getErrorMessage(err.code));
            setLoading(false);
            throw err;
        }
    };

    /**
     * Verify OTP code
     * @param {string} code - 6-digit OTP code
     * @returns {Promise<UserCredential>}
     */
    const verifyOTP = async (code) => {
        try {
            setLoading(true);
            setError(null);

            if (!verificationId) {
                throw new Error('No verification ID found. Please send OTP first.');
            }

            // Create credential with verification ID and code
            const credential = PhoneAuthProvider.credential(verificationId, code);

            // Sign in with credential
            const result = await signInWithCredential(auth, credential);

            setLoading(false);
            return result;
        } catch (err) {
            setError(getErrorMessage(err.code));
            setLoading(false);
            throw err;
        }
    };

    /**
     * Resend OTP
     * @param {string} phoneNumber - Phone number in E.164 format
     * @returns {Promise<void>}
     */
    const resendOTP = async (phoneNumber) => {
        if (countdown > 0) {
            setError(`Please wait ${countdown} seconds before resending.`);
            return;
        }
        return sendOTP(phoneNumber);
    };

    /**
     * Clear error state
     */
    const clearError = () => {
        setError(null);
    };

    /**
     * Reset OTP state
     */
    const reset = () => {
        setVerificationId(null);
        setCountdown(0);
        setError(null);
        setLoading(false);
    };

    return {
        sendOTP,
        verifyOTP,
        resendOTP,
        loading,
        error,
        countdown,
        clearError,
        reset,
        initializeRecaptcha
    };
};

/**
 * Convert Firebase error codes to user-friendly messages
 * @param {string} errorCode - Firebase error code
 * @returns {string} User-friendly error message
 */
const getErrorMessage = (errorCode) => {
    const errorMessages = {
        'auth/invalid-phone-number': 'Invalid phone number format.',
        'auth/missing-phone-number': 'Phone number is required.',
        'auth/quota-exceeded': 'SMS quota exceeded. Please try again later.',
        'auth/user-disabled': 'This account has been disabled.',
        'auth/invalid-verification-code': 'Invalid verification code.',
        'auth/invalid-verification-id': 'Invalid verification ID.',
        'auth/code-expired': 'Verification code has expired.',
        'auth/network-request-failed': 'Network error. Please check your connection.',
    };

    return errorMessages[errorCode] || 'An error occurred. Please try again.';
};
