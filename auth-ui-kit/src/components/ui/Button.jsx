import React from 'react';
import '../../styles/neumorphic.css';
import '../../styles/animations.css';

/**
 * Neumorphic Button Component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button content
 * @param {'primary'|'secondary'|'google'|'default'} props.variant - Button style variant
 * @param {boolean} props.loading - Show loading spinner
 * @param {boolean} props.disabled - Disable button
 * @param {boolean} props.fullWidth - Make button full width
 * @param {Function} props.onClick - Click handler
 * @param {string} props.type - Button type (button, submit, reset)
 * @param {string} props.className - Additional CSS classes
 */
const Button = ({
    children,
    variant = 'default',
    loading = false,
    disabled = false,
    fullWidth = false,
    onClick,
    type = 'button',
    className = '',
    ...props
}) => {
    const getVariantClass = () => {
        switch (variant) {
            case 'primary':
                return 'neu-button-primary';
            case 'secondary':
                return 'neu-button-secondary';
            case 'google':
                return 'neu-button-google';
            default:
                return '';
        }
    };

    const buttonClasses = [
        'neu-button',
        getVariantClass(),
        fullWidth ? 'neu-button-full' : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <button
            type={type}
            className={buttonClasses}
            onClick={onClick}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <span className="neu-spinner neu-spinner-sm"></span>
                    <span>Loading...</span>
                </span>
            ) : (
                children
            )}
        </button>
    );
};

export default Button;
