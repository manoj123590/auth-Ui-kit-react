import { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../config/firebase';

/**
 * Custom hook for Google authentication
 * Provides method for Google OAuth sign-in
 */
export const useGoogleAuth = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * Sign in with Google OAuth
     * @returns {Promise<UserCredential>}
     */
    const signInWithGoogle = async () => {
        try {
            setLoading(true);
            setError(null);

            const provider = new GoogleAuthProvider();

            // Optional: Add custom parameters
            provider.setCustomParameters({
                prompt: 'select_account'
            });

            const result = await signInWithPopup(auth, provider);

            // You can get additional Google user info from the credential
            // const credential = GoogleAuthProvider.credentialFromResult(result);
            // const token = credential.accessToken;

            setLoading(false);
            return result;
        } catch (err) {
            setError(getErrorMessage(err.code));
            setLoading(false);
            throw err;
        }
    };

    /**
     * Clear error state
     */
    const clearError = () => {
        setError(null);
    };

    return {
        signInWithGoogle,
        loading,
        error,
        clearError
    };
};

/**
 * Convert Firebase error codes to user-friendly messages
 * @param {string} errorCode - Firebase error code
 * @returns {string} User-friendly error message
 */
const getErrorMessage = (errorCode) => {
    const errorMessages = {
        'auth/popup-closed-by-user': 'Sign-in popup was closed.',
        'auth/cancelled-popup-request': 'Sign-in was cancelled.',
        'auth/popup-blocked': 'Sign-in popup was blocked by the browser.',
        'auth/account-exists-with-different-credential': 'An account already exists with the same email.',
        'auth/network-request-failed': 'Network error. Please check your connection.',
    };

    return errorMessages[errorCode] || 'An error occurred during Google sign-in.';
};
