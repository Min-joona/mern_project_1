import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';
import { useNavigate, Link } from 'react-router-dom';
import GlassCard from '../components/common/GlassCard';
import NeonButton from '../components/common/NeonButton';

const Signup: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
            <GlassCard className="max-w-md w-full p-10">
                <h2 className="text-3xl font-black italic text-white uppercase mb-2 tracking-tighter">Join the Academy</h2>
                <p className="text-gray-500 text-xs mb-8 uppercase tracking-widest">Create your credentials, trainee.</p>

                {error && <div className="bg-[#e23636]/20 border border-[#e23636] text-[#e23636] p-4 rounded mb-6 text-sm">{error}</div>}

                <form onSubmit={handleSignup} className="space-y-6">
                    <div>
                        <label className="block text-gray-400 text-xs font-bold uppercase mb-2">Email Address</label>
                        <input
                            type="email"
                            className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white focus:border-[#e23636] outline-none transition-colors"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-xs font-bold uppercase mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white focus:border-[#e23636] outline-none transition-colors"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-xs font-bold uppercase mb-2">Confirm Password</label>
                        <input
                            type="password"
                            className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white focus:border-[#e23636] outline-none transition-colors"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>
                    <NeonButton type="submit" color="red" className="w-full py-4">REGISTER ACCOUNT</NeonButton>
                </form>

                <p className="mt-10 text-center text-gray-500 text-sm">
                    Already registered? <Link to="/login" className="text-[#e23636] hover:underline">Login to Base</Link>
                </p>
            </GlassCard>
        </div>
    );
};

export default Signup;
