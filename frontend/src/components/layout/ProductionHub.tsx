import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../common/GlassCard';
import AntiGravityWrapper from '../common/AntiGravityWrapper';

const timelineEvents = [
    { year: '2024', event: 'Project Announcement at SDCC', status: 'Completed' },
    { year: '2025', event: 'Primary Filming in London & Atlanta', status: 'In Progress' },
    { year: '2026', event: 'VFX & Post-Production', status: 'Upcoming' },
    { year: 'May 2026', event: 'Global Premiere', status: 'Scheduled' },
];

const ProductionHub: React.FC = () => {
    return (
        <section className="py-24 bg-gradient-to-b from-dark-bg to-black relative overflow-hidden">
            <div className="container mx-auto px-4">
                <h2 className="section-title">
                    — PRODUCTION HUB —
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Timeline */}
                    <GlassCard className="p-8">
                        <h3 className="text-xl font-bold text-white mb-8 uppercase tracking-widest text-[#e23636]">Development Timeline</h3>
                        <div className="space-y-8 relative">
                            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/10"></div>
                            {timelineEvents.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative pl-12"
                                >
                                    <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-[#e23636] shadow-[0_0_10px_#e23636]"></div>
                                    <div className="text-[#e23636] font-black text-lg italic">{item.year}</div>
                                    <div className="text-white font-bold">{item.event}</div>
                                    <div className="text-gray-500 text-sm uppercase tracking-tighter">{item.status}</div>
                                </motion.div>
                            ))}
                        </div>
                    </GlassCard>

                    {/* Crew / Behind the scenes */}
                    <div className="grid grid-cols-2 gap-6">
                        <AntiGravityWrapper className="h-full w-full" intensity={0.003}>
                            <GlassCard className="p-6 h-full flex flex-col justify-center text-center">
                                <div className="text-4xl font-black text-white italic mb-2">RUSSO</div>
                                <div className="text-[#e23636] text-xs font-bold uppercase tracking-widest">Directors</div>
                            </GlassCard>
                        </AntiGravityWrapper>
                        <AntiGravityWrapper className="h-full w-full" intensity={0.004}>
                            <GlassCard className="p-6 h-full flex flex-col justify-center text-center">
                                <div className="text-4xl font-black text-white italic mb-2">$350M+</div>
                                <div className="text-[#e23636] text-xs font-bold uppercase tracking-widest">Production budget</div>
                            </GlassCard>
                        </AntiGravityWrapper>
                        <GlassCard className="col-span-2 p-6 overflow-hidden relative group">
                            <img
                                src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800"
                                alt="BTS"
                                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-1000"
                            />
                            <div className="relative z-10">
                                <h4 className="text-white font-black italic uppercase">Behind the Scenes</h4>
                                <p className="text-gray-400 text-sm mt-2">Exclusive look at the making of a masterpiece.</p>
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductionHub;
