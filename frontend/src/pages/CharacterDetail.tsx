import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import CanvasScene from '../components/three/CanvasScene';
import CharacterModel from '../components/three/CharacterModel';
import GlassCard from '../components/common/GlassCard';
import NeonButton from '../components/common/NeonButton';
import AntiGravityWrapper from '../components/common/AntiGravityWrapper';

interface Character {
    _id: string;
    slug: string;
    name: string;
    actor: string;
    role: string;
    biography: string;
    imageUrl: string;
    powers: string[];
    stats?: {
        strength: number;
        agility: number;
        intelligence: number;
    };
}

const CharacterDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [character, setCharacter] = useState<Character | null>(null);
    const [modelData, setModelData] = useState<any>(null);
    const [suitIndex, setSuitIndex] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const charRes = await axios.get(`http://localhost:5000/api/characters/${slug}`);
                setCharacter(charRes.data);

                const modelRes = await axios.get(`http://localhost:5000/api/characters/${charRes.data._id}/3d-model`);
                setModelData(modelRes.data);
            } catch (err) {
                console.warn('Backend error or character not found');
            }
        };
        fetchData();
    }, [slug]);

    if (!character) return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="text-[#e23636] font-black italic text-4xl animate-pulse">ASSEMBLING...</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0a] relative overflow-hidden flex flex-col lg:flex-row">
            {/* 3D Viewer Section */}
            <div className="w-full lg:w-2/3 h-[50vh] lg:h-screen relative">
                <CanvasScene>
                    <CharacterModel
                        modelUrl={modelData?.modelUrl || '/models/placeholder.glb'}
                        powerEffect={character.powers?.includes('Lightning') ? 'lightning' : 'none'}
                        suitIndex={suitIndex}
                    />
                </CanvasScene>

                <div className="absolute top-10 left-10 z-20">
                    <NeonButton color="silver" variant="outline" onClick={() => navigate('/')}>
                        ← BACK TO HUB
                    </NeonButton>
                </div>

                <div className="absolute bottom-10 left-10 z-20">
                    <div className="text-[#e23636] text-xs font-bold tracking-[0.4em] uppercase mb-2">Subject Performance</div>
                    <div className="flex gap-4">
                        {['STR', 'AGI', 'INT'].map((stat) => {
                            let value = 90;
                            if (character.stats) {
                                if (stat === 'STR') value = character.stats.strength;
                                else if (stat === 'AGI') value = character.stats.agility;
                                else if (stat === 'INT') value = character.stats.intelligence;
                            }
                            return (
                                <div key={stat} className="text-center">
                                    <div className="text-white font-black italic text-xl">
                                        {value}
                                    </div>
                                    <div className="text-gray-500 text-[10px] uppercase font-bold">{stat}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Info Panel */}
            <div className="w-full lg:w-1/3 p-6 lg:p-12 z-10 flex flex-col justify-center">
                <AntiGravityWrapper intensity={0.005} className="h-full">
                    <GlassCard className="p-10 h-full flex flex-col border-l-4 border-l-[#e23636]">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <div className="text-[#e23636] font-black italic tracking-widest text-xs mb-2 uppercase">Personnel File: {character.slug}</div>
                            <h1 className="text-5xl lg:text-7xl font-black italic text-white uppercase tracking-tighter mb-2">
                                {character.name.split(' ')[0]} <br />
                                <span className="text-gray-500">{character.name.split(' ').slice(1).join(' ')}</span>
                            </h1>
                            <h2 className="text-xl font-bold uppercase tracking-widest text-[#e23636] mb-8">{character.role}</h2>

                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-3">Biography</h3>
                                    <p className="text-gray-300 text-sm leading-relaxed italic">
                                        {character.biography || "No intelligence reports available for this individual."}
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-3">Classified Abilities</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {character.powers?.map(p => (
                                            <span key={p} className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] text-white font-bold uppercase">
                                                {p}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 space-y-4">
                                <NeonButton color="red" variant="solid" className="w-full">ENGAGE MISSION</NeonButton>
                                {character.slug === 'robert-downey-jr' && (
                                    <NeonButton
                                        color="silver"
                                        variant="outline"
                                        className="w-full"
                                        onClick={() => setSuitIndex(s => 1 - s)}
                                    >
                                        RE-EQUIP ARMOR: MK {suitIndex ? 85 : 42}
                                    </NeonButton>
                                )}
                            </div>
                        </motion.div>
                    </GlassCard>
                </AntiGravityWrapper>
            </div>

            {/* Background Atmosphere */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#e23636]/5 rounded-full blur-[200px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-[#4a90e2]/5 rounded-full blur-[200px] pointer-events-none" />
        </div>
    );
};

export default CharacterDetail;
