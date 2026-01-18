import { useEffect, useState } from 'react';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../services/firebase';
import { useNavigate, Link } from 'react-router-dom';
import GlassCard from '../components/common/GlassCard';
import NeonButton from '../components/common/NeonButton';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            navigate('/');
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
            <GlassCard className="max-w-md w-full p-10">
                <h2 className="text-3xl font-black italic text-white uppercase mb-2 tracking-tighter">Welcome Back</h2>
                <p className="text-gray-500 text-xs mb-8 uppercase tracking-widest">Identify yourself, Avenger.</p>

                {error && <div className="bg-[#e23636]/20 border border-[#e23636] text-[#e23636] p-4 rounded mb-6 text-sm">{error}</div>}

                <form onSubmit={handleLogin} className="space-y-6">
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
                    <NeonButton type="submit" color="red" className="w-full py-4">DEPLOY MISSION</NeonButton>
                </form>

                <div className="mt-6 flex items-center gap-4 text-gray-600">
                    <div className="h-px bg-white/10 flex-1"></div>
                    <span className="text-xs uppercase">OR</span>
                    <div className="h-px bg-white/10 flex-1"></div>
                </div>

                <button
                    onClick={handleGoogleLogin}
                    className="w-full mt-6 py-4 bg-white/5 border border-white/20 rounded-lg text-white font-bold text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
                >
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                    SIGN IN WITH GOOGLE
                </button>

                <p className="mt-10 text-center text-gray-500 text-sm">
                    New to the hub? <Link to="/signup" className="text-[#e23636] hover:underline">Register Fleet</Link>
                </p>
            </GlassCard>
        </div>
    );
};

export default Login;
