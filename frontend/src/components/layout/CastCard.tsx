import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../common/GlassCard';

interface CastCardProps {
    character: {
        _id: string;
        slug: string;
        name: string;
        role: string;
        imageUrl?: string; // Matching new model
        image?: string; // Backwards compatibility
        color?: string;
        biography?: string;
    };
}

const CastCard: React.FC<CastCardProps> = ({ character }) => {
    const navigate = useNavigate();
    const [isHovered, setIsHovered] = useState(false);

    const image = character.imageUrl || character.image;

    return (
        <motion.div
            className="cast-card group"
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={() => navigate(`/character/${character.slug}`)}
        >
            <div className="card-image-wrap">
                <img
                    src={image}
                    alt={character.name}
                    className="card-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
            </div>

            <div className="card-info">
                <h3 className="card-name">
                    {character.name}
                </h3>
                <p className="card-role">
                    {character.role}
                </p>

                <AnimatePresence>
                    {isHovered && (
                        <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-gray-400 text-[10px] mt-3 line-clamp-2 uppercase tracking-widest opacity-60"
                        >
                            {character.biography || "ACCESS DENIED - LEVEL 7 CLEARANCE REQUIRED"}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>

            <div className="absolute top-4 right-4 text-[8px] font-bold tracking-[4px] opacity-10 group-hover:opacity-30 transition-opacity font-oswald text-white flex flex-col items-end">
                <span>FILEID: 00{character._id.slice(-3)}</span>
                <span>STATUS: ACTIVE</span>
            </div>
        </motion.div>
    );
};

export default CastCard;
