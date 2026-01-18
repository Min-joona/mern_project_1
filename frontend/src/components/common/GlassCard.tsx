import React from 'react';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    blur?: string;
    opacity?: number;
}

const GlassCard: React.FC<GlassCardProps> = ({
    children,
    className = "",
    blur = "10px",
    opacity = 0.1
}) => {
    return (
        <div
            className={`rounded-xl border border-white/20 shadow-xl overflow-hidden ${className}`}
            style={{
                background: `rgba(255, 255, 255, ${opacity})`,
                backdropFilter: `blur(${blur})`,
                WebkitBackdropFilter: `blur(${blur})`,
            }}
        >
            {children}
        </div>
    );
};

export default GlassCard;
