import { useEffect, useState } from 'react';
import axios from 'axios';
import HeroSection from '../components/layout/HeroSection';
import CastGrid from '../components/layout/CastGrid';
import ProductionHub from '../components/layout/ProductionHub';
import BoxOfficeTracker from '../components/layout/BoxOfficeTracker';
import ImaxExperience from '../components/layout/ImaxExperience';

interface Character {
    _id: string;
    slug: string;
    name: string;
    role: string;
    image: string;
    color: string;
}

const Home: React.FC = () => {
    const [characters, setCharacters] = useState<Character[]>([]);

    useEffect(() => {
        const fetchCharacters = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/characters');
                if (res.data.length > 0) setCharacters(res.data);
            } catch (err) {
                console.warn('Backend offline or error, character list might be empty');
            }
        };
        fetchCharacters();
    }, []);

    return (
        <main className="bg-[#0a0a0a] min-h-screen text-white">
            <HeroSection />
            <CastGrid characters={characters} />
            <ProductionHub />
            <BoxOfficeTracker />
            <ImaxExperience />

            {/* Footer */}
            <footer className="py-20 border-t border-white/5 text-center">
                <div className="text-4xl font-black italic mb-6">AVENGERS</div>
                <p className="text-gray-500 text-sm tracking-widest uppercase">© 2026 MARVEL STUDIOS. ALL RIGHTS RESERVED.</p>
            </footer>
        </main>
    );
};

export default Home;
