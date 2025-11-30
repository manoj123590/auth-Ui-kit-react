import React from 'react';
import '../../styles/neumorphic.css';

/**
 * Neumorphic Card Component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {'raised'|'inset'|'glass'} props.variant - Card style variant
 * @param {string} props.className - Additional CSS classes
 */
const Card = ({
    children,
    variant = 'raised',
    className = '',
    ...props
}) => {
    const getVariantClass = () => {
        switch (variant) {
            case 'inset':
                return 'neu-inset';
            case 'glass':
                return 'neu-card neu-glass';
            default:
                return 'neu-card';
        }
    };

    const cardClasses = [
        getVariantClass(),
        className
    ].filter(Boolean).join(' ');

    return (
        <div className={cardClasses} {...props}>
            {children}
        </div>
    );
};

export default Card;
