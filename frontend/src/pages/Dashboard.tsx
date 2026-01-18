import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuthContext';
import GlassCard from '../components/common/GlassCard';
import NeonButton from '../components/common/NeonButton';
import AntiGravityWrapper from '../components/common/AntiGravityWrapper';
import { auth } from '../services/firebase';

const Dashboard: React.FC = () => {
    const { currentUser } = useAuth();

    return (
        <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-20 px-4">
            <div className="container mx-auto max-w-6xl">
                <header className="flex flex-col md:flex-row items-center gap-8 mb-16">
                    <AntiGravityWrapper className="w-32 h-32" intensity={0.01}>
                        <div className="w-full h-full rounded-full border-4 border-[#e23636] overflow-hidden shadow-[0_0_20px_#e23636]/50">
                            <img
                                src={currentUser?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.uid}`}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </AntiGravityWrapper>
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl font-black italic text-white uppercase tracking-tighter">
                            {currentUser?.displayName || 'Unknown Hero'}
                        </h1>
                        <p className="text-[#e23636] font-bold uppercase tracking-[0.3em] text-xs mt-2">
                            Level 1 Avenger • Status: Active
                        </p>
                        <div className="mt-6 flex gap-4 justify-center md:justify-start">
                            <NeonButton color="silver" variant="outline" className="text-xs py-2" onClick={() => auth.signOut()}>ABORT MISSION (LOGOUT)</NeonButton>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-black italic text-white uppercase mb-6 tracking-tighter flex items-center gap-3">
                                <span className="w-8 h-1 bg-[#e23636]"></span>
                                Your Watchlist
                            </h2>
                            <GlassCard className="p-12 text-center">
                                <div className="text-gray-600 mb-6">
                                    <svg className="w-16 h-16 mx-auto mb-4 opacity-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14h2v2h-2v-2zm0-10h2v8h-2V6z" /></svg>
                                    Your stash is empty. Start adding movies.
                                </div>
                                <NeonButton color="red" variant="solid" onClick={() => window.location.href = '/'}>SECURE CONTENT</NeonButton>
                            </GlassCard>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black italic text-white uppercase mb-6 tracking-tighter flex items-center gap-3">
                                <span className="w-8 h-1 bg-[#4a90e2]"></span>
                                Favorite Characters
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                {/* Placeholder for favorites */}
                                <GlassCard className="p-4 text-center border-dashed border-2 border-white/5 opacity-50">
                                    <div className="text-3xl mb-2">?</div>
                                    <div className="text-xs uppercase font-bold text-gray-500">Recruit Space</div>
                                </GlassCard>
                            </div>
                        </section>
                    </div>

                    <aside className="space-y-8">
                        <GlassCard className="p-8 border-l-4 border-l-[#e23636]">
                            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Achievement Stats</h3>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between text-xs mb-2">
                                        <span className="text-gray-500 uppercase">Knowledge Level</span>
                                        <span className="text-white">45%</span>
                                    </div>
                                    <div className="w-full bg-white/5 h-1 rounded-full">
                                        <div className="bg-[#e23636] h-full w-[45%] rounded-full shadow-[0_0_10px_#e23636]"></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-xs mb-2">
                                        <span className="text-gray-500 uppercase">Mission Completion</span>
                                        <span className="text-white">12%</span>
                                    </div>
                                    <div className="w-full bg-white/5 h-1 rounded-full">
                                        <div className="bg-[#4a90e2] h-full w-[12%] rounded-full shadow-[0_0_10px_#4a90e2]"></div>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>

                        <GlassCard className="p-8">
                            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Security Notice</h3>
                            <p className="text-gray-500 text-xs leading-relaxed italic">
                                Your data is encrypted with Vibranium-grade security protocols.
                                Unauthorized access to this terminal is strictly prohibited by SHIELD.
                            </p>
                        </GlassCard>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
