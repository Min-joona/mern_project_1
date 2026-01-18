import React from 'react';
import CastCard from './CastCard';
import AntiGravityWrapper from '../common/AntiGravityWrapper';

interface Character {
    _id: string;
    slug: string;
    name: string;
    role: string;
    imageUrl?: string;
    image?: string;
    color?: string;
    biography?: string;
}

interface CastGridProps {
    characters: Character[];
}

const CastGrid: React.FC<CastGridProps> = ({ characters }) => {
    // Fill up to 6 slots for a standard grid, or use passed charaters
    const displayCharacters = [...characters];

    return (
        <div className="cast-section px-4 relative overflow-hidden">
            <h2 className="section-title">
                — TOP CASTS —
            </h2>

            <div className="cast-grid">
                {displayCharacters.map((char) => (
                    <CastCard key={char._id} character={char} />
                ))}
            </div>
        </div>
    );
};

export default CastGrid;
