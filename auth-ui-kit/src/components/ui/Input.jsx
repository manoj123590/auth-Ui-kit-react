import React, { useState } from 'react';
import '../../styles/neumorphic.css';
import './Input.css';

/**
 * Neumorphic Input Component
 * @param {Object} props
 * @param {string} props.label - Input label
 * @param {string} props.type - Input type (text, email, password, tel, etc.)
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.value - Input value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.error - Error message
 * @param {boolean} props.disabled - Disable input
 * @param {string} props.icon - Icon to display (optional)
 * @param {string} props.className - Additional CSS classes
 */
const Input = ({
    label,
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    disabled = false,
    icon,
    className = '',
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const inputType = type === 'password' && showPassword ? 'text' : type;

    const inputClasses = [
        'neu-input',
        error ? 'neu-input-error shake' : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <div className="input-wrapper">
            {label && (
                <label className="input-label">
                    {label}
                </label>
            )}

            <div className="input-container">
                {icon && (
                    <span className="input-icon input-icon-left">
                        {icon}
                    </span>
                )}

                <input
                    type={inputType}
                    className={inputClasses}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    style={{
                        paddingLeft: icon ? '40px' : undefined,
                        paddingRight: type === 'password' ? '40px' : undefined
                    }}
                    {...props}
                />

                {type === 'password' && (
                    <button
                        type="button"
                        className="input-icon input-icon-right password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        tabIndex={-1}
                    >
                        {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                )}
            </div>

            {error && (
                <span className="input-error-message fade-in">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;
