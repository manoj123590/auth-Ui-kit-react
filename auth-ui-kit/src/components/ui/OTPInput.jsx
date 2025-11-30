import React, { useRef, useEffect } from 'react';
import './OTPInput.css';

/**
 * OTP Input Component
 * Renders 6 individual input boxes for OTP entry
 * @param {Object} props
 * @param {string} props.value - OTP value (6 digits)
 * @param {Function} props.onChange - Change handler
 * @param {boolean} props.error - Error state
 * @param {boolean} props.disabled - Disable inputs
 */
const OTPInput = ({
    value = '',
    onChange,
    error = false,
    disabled = false
}) => {
    const inputRefs = useRef([]);
    const length = 6;

    useEffect(() => {
        // Auto-focus first input on mount
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index, e) => {
        const val = e.target.value;

        // Only allow numbers
        if (val && !/^\d$/.test(val)) {
            return;
        }

        const newValue = value.split('');
        newValue[index] = val;
        const newOTP = newValue.join('');

        onChange(newOTP);

        // Auto-focus next input
        if (val && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace
        if (e.key === 'Backspace') {
            if (!value[index] && index > 0) {
                // If current input is empty, focus previous input
                inputRefs.current[index - 1]?.focus();
            } else {
                // Clear current input
                const newValue = value.split('');
                newValue[index] = '';
                onChange(newValue.join(''));
            }
        }

        // Handle arrow keys
        if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
        if (e.key === 'ArrowRight' && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text/plain').slice(0, length);

        // Only allow numbers
        if (!/^\d+$/.test(pastedData)) {
            return;
        }

        onChange(pastedData);

        // Focus the next empty input or last input
        const nextIndex = Math.min(pastedData.length, length - 1);
        inputRefs.current[nextIndex]?.focus();
    };

    return (
        <div className="otp-container">
            {Array.from({ length }).map((_, index) => (
                <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className={`otp-input neu-input ${error ? 'neu-input-error shake' : ''}`}
                    value={value[index] || ''}
                    onChange={(e) => handleChange(index, e)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    disabled={disabled}
                />
            ))}
        </div>
    );
};

export default OTPInput;
