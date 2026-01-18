import React from 'react';

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    color?: 'red' | 'blue' | 'silver';
    variant?: 'solid' | 'outline';
}

const NeonButton: React.FC<NeonButtonProps> = ({
    children,
    color = 'red',
    variant = 'solid',
    className = "",
    ...props
}) => {
    const colorMap = {
        red: {
            text: 'text-[#e23636]',
            bg: 'bg-[#e23636]',
            border: 'border-[#e23636]',
            shadow: 'shadow-[#e23636]/50',
            hoverShadow: 'hover:shadow-[#e23636]/80',
        },
        blue: {
            text: 'text-[#4a90e2]',
            bg: 'bg-[#4a90e2]',
            border: 'border-[#4a90e2]',
            shadow: 'shadow-[#4a90e2]/50',
            hoverShadow: 'hover:shadow-[#4a90e2]/80',
        },
        silver: {
            text: 'text-[#c0c0c0]',
            bg: 'bg-[#c0c0c0]',
            border: 'border-[#c0c0c0]',
            shadow: 'shadow-[#c0c0c0]/50',
            hoverShadow: 'hover:shadow-[#c0c0c0]/80',
        }
    };

    const selected = colorMap[color];

    const baseStyles = "px-6 py-2 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2";

    const variantStyles = variant === 'solid'
        ? `${selected.bg} text-white shadow-lg ${selected.shadow} ${selected.hoverShadow}`
        : `bg-transparent border-2 ${selected.border} ${selected.text} hover:bg-white/10`;

    return (
        <button
            className={`${baseStyles} ${variantStyles} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default NeonButton;
