import { useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    updateProfile,
    onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../config/firebase';

/**
 * Custom hook for authentication
 * Provides methods for login, register, logout, and password reset
 * Also tracks current user state and loading/error states
 */
export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Subscribe to auth state changes
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        // Cleanup subscription
        return () => unsubscribe();
    }, []);

    /**
     * Register a new user with email and password
     * @param {string} email - User's email
     * @param {string} password - User's password
     * @param {string} displayName - User's display name (optional)
     * @returns {Promise<UserCredential>}
     */
    const register = async (email, password, displayName = '') => {
        try {
            setLoading(true);
            setError(null);

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            // Update profile with display name if provided
            if (displayName) {
                await updateProfile(userCredential.user, { displayName });
            }

            setLoading(false);
            return userCredential;
        } catch (err) {
            setError(getErrorMessage(err.code));
            setLoading(false);
            throw err;
        }
    };

    /**
     * Login with email and password
     * @param {string} email - User's email
     * @param {string} password - User's password
     * @returns {Promise<UserCredential>}
     */
    const login = async (email, password) => {
        try {
            setLoading(true);
            setError(null);

            const userCredential = await signInWithEmailAndPassword(auth, email, password);

            setLoading(false);
            return userCredential;
        } catch (err) {
            setError(getErrorMessage(err.code));
            setLoading(false);
            throw err;
        }
    };

    /**
     * Logout current user
     * @returns {Promise<void>}
     */
    const logout = async () => {
        try {
            setLoading(true);
            setError(null);

            await signOut(auth);

            setLoading(false);
        } catch (err) {
            setError(getErrorMessage(err.code));
            setLoading(false);
            throw err;
        }
    };

    /**
     * Send password reset email
     * @param {string} email - User's email
     * @returns {Promise<void>}
     */
    const resetPassword = async (email) => {
        try {
            setLoading(true);
            setError(null);

            await sendPasswordResetEmail(auth, email);

            setLoading(false);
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
        user,
        loading,
        error,
        register,
        login,
        logout,
        resetPassword,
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
        'auth/email-already-in-use': 'This email is already registered.',
        'auth/invalid-email': 'Invalid email address.',
        'auth/operation-not-allowed': 'Operation not allowed.',
        'auth/weak-password': 'Password should be at least 6 characters.',
        'auth/user-disabled': 'This account has been disabled.',
        'auth/user-not-found': 'No account found with this email.',
        'auth/wrong-password': 'Incorrect password.',
        'auth/too-many-requests': 'Too many attempts. Please try again later.',
        'auth/network-request-failed': 'Network error. Please check your connection.',
    };

    return errorMessages[errorCode] || 'An error occurred. Please try again.';
};
