import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AntiGravityWrapper from '../common/AntiGravityWrapper';
import NeonButton from '../common/NeonButton';
import GlassCard from '../common/GlassCard';

const HeroSection: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <section className="hero-section">
            <div className="hero-grid-overlay" />

            <div className="hero-background-effects">
                <div className="glow-sphere purple" />
                <div className="glow-sphere red" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="hero-content container mx-auto px-4"
            >
                <div className="hero-badge animate-pulse-red">
                    MARVEL STUDIOS PRESENTS
                </div>

                <div className="hero-title">
                    <span className="title-top">AVENGERS</span>
                    <span className="title-bottom">DOOMSDAY</span>
                </div>

                <p className="hero-tagline">
                    The Multiverse is collapsing. A new era of Doom begins as Victor von Doom emerges to reshape reality in his own image.
                </p>

                {/* Search Bar Upgrade */}
                <div className="max-w-2xl w-full mx-auto mb-16 relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-marvel-red to-purple-600 rounded-full blur opacity-10 group-focus-within:opacity-40 transition duration-1000"></div>
                    <div className="relative flex items-center bg-black/40 backdrop-blur-3xl border border-white/10 rounded-full overflow-hidden">
                        <input
                            type="text"
                            placeholder="Search heroes, lore, or theaters..."
                            className="w-full bg-transparent py-5 px-10 text-white focus:outline-none placeholder:text-white/20"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="mr-2 bg-marvel-red hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95">
                            SEARCH
                        </button>
                    </div>
                </div>

                <div className="hero-actions">
                    <button className="btn-marvel-primary">EXPLORE MULTIVERSE</button>
                    <button className="btn-marvel-outline">WATCH TRAILER</button>
                </div>
            </motion.div>

            {/* Floating Stats Bar */}
            <div className="absolute bottom-12 left-0 w-full flex justify-center items-center gap-16 z-20 px-4">
                <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-white/10 hidden md:block" />
                <div className="flex gap-12 md:gap-24">
                    <div className="text-center group cursor-default">
                        <div className="text-3xl font-black text-white italic group-hover:text-marvel-red transition-colors">$2.5B+</div>
                        <div className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-oswald font-bold">Box Office</div>
                    </div>
                    <div className="text-center group cursor-default">
                        <div className="text-3xl font-black text-white italic group-hover:text-marvel-red transition-colors">9.2/10</div>
                        <div className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-oswald font-bold">IMDb Score</div>
                    </div>
                    <div className="text-center group cursor-default">
                        <div className="text-3xl font-black text-white italic group-hover:text-marvel-red transition-colors">40+</div>
                        <div className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-oswald font-bold">Heroes</div>
                    </div>
                </div>
                <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-white/10 hidden md:block" />
            </div>
        </section>
    );
};

export default HeroSection;
