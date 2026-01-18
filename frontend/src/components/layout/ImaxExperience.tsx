import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../common/GlassCard';
import NeonButton from '../common/NeonButton';

const ImaxExperience: React.FC = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-black border-t border-white/5">
            <div className="container mx-auto px-4 text-center">
                <h2 className="section-title !mb-4">
                    — Experience it in <span className="text-marvel-blue">IMAX</span> —
                </h2>
                <p className="max-w-2xl mx-auto text-gray-400 mb-16 uppercase tracking-[0.4em] text-[10px] font-bold opacity-60">
                    Filmed for IMAX. 26% more picture. Infinite immersion.
                </p>

                <div className="relative group max-w-5xl mx-auto">
                    <GlassCard className="aspect-[21/9] overflow-hidden relative">
                        <img
                            src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=1200"
                            alt="IMAX Theater"
                            className="w-full h-full object-cover opacity-50 contrast-125 group-hover:scale-105 transition-transform duration-1000"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="text-[#4a90e2] text-8xl font-black italic mb-4 opacity-20 select-none group-hover:opacity-40 transition-opacity"
                            >
                                IMAX
                            </motion.div>
                            <h3 className="text-white text-3xl font-black uppercase italic mb-6">Virtual Theater Preview</h3>
                            <NeonButton color="blue" variant="solid">LAUNCH VR PREVIEW</NeonButton>
                        </div>

                        {/* Ambient Glow */}
                        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#4a90e2]/10 rounded-full blur-[100px]"></div>
                        <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#4a90e2]/10 rounded-full blur-[100px]"></div>
                    </GlassCard>
                </div>

                {/* Theater Locator Simulation */}
                <div className="mt-20 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    <div className="p-8 border border-white/5 rounded-2xl bg-white/5 backdrop-blur-md">
                        <h4 className="text-white font-bold uppercase tracking-widest mb-4">Find IMAX Near You</h4>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="ENTER CITY OR ZIP CODE"
                                className="w-full border-b border-white/20 bg-transparent py-4 text-white focus:outline-none focus:border-[#4a90e2] transition-colors"
                            />
                        </div>
                        <div className="mt-8 space-y-4">
                            <div className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-[#4a90e2]/50 transition-colors cursor-pointer">
                                <div className="text-white font-bold">TCL Chinese Theatre</div>
                                <div className="text-gray-500 text-xs mt-1 uppercase">Los Angeles, CA</div>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden grayscale contrast-150 border border-white/10 relative h-[300px] md:h-auto">
                        <img
                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                            alt="Map Placeholder"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[#4a90e2]/10 mix-blend-overlay"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center animate-pulse shadow-[0_0_20px_#4a90e2]">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImaxExperience;
