import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../common/GlassCard';
import AntiGravityWrapper from '../common/AntiGravityWrapper';

const BoxOfficeTracker: React.FC = () => {
    return (
        <section className="py-20 relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
            <div className="container mx-auto px-4">
                <h2 className="section-title">
                    — GLOBAL BOX OFFICE —
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <AntiGravityWrapper intensity={0.001}>
                        <GlassCard className="p-10 text-center border-t-4 border-t-[#e23636]">
                            <div className="text-gray-500 uppercase text-xs font-bold tracking-widest mb-4">Domestic (USA)</div>
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                className="text-5xl font-black text-white italic mb-2"
                            >
                                $850M
                            </motion.div>
                            <div className="w-full bg-white/5 h-1 rounded-full mt-4">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '34%' }}
                                    className="h-full bg-[#e23636] rounded-full"
                                />
                            </div>
                        </GlassCard>
                    </AntiGravityWrapper>

                    <AntiGravityWrapper intensity={0.002}>
                        <GlassCard className="p-10 text-center border-t-4 border-t-[#4a90e2] scale-110 z-10">
                            <div className="text-gray-500 uppercase text-xs font-bold tracking-widest mb-4">Worldwide Total</div>
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                className="text-6xl font-black text-white italic mb-2 text-[#4a90e2]"
                            >
                                $2.5B
                            </motion.div>
                            <p className="text-gray-400 text-sm mt-4 italic">Surpassing Infinity War in record time.</p>
                        </GlassCard>
                    </AntiGravityWrapper>

                    <AntiGravityWrapper intensity={0.001}>
                        <GlassCard className="p-10 text-center border-t-4 border-t-[#c0c0c0]">
                            <div className="text-gray-500 uppercase text-xs font-bold tracking-widest mb-4">International</div>
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                className="text-5xl font-black text-white italic mb-2"
                            >
                                $1.65B
                            </motion.div>
                            <div className="w-full bg-white/5 h-1 rounded-full mt-4">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '66%' }}
                                    className="h-full bg-white rounded-full"
                                />
                            </div>
                        </GlassCard>
                    </AntiGravityWrapper>
                </div>
            </div>
        </section>
    );
};

export default BoxOfficeTracker;
