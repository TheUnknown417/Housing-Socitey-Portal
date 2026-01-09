import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Shield, ArrowLeft, Building2, Lock, User, Sparkles, Terminal, ChevronRight } from 'lucide-react';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(username, password);

    if (result.success) {
      if (result.user?.role === 'admin') {
        setLoading(false);
        setTimeout(() => {
          navigate('/admin/overview', { replace: true });
        }, 50);
      } else {
        setError('Access denied. Admin credentials required.');
        setLoading(false);
      }
    } else {
      setError(result.message || 'Invalid credentials');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Admin-Specific Grid Background (More dense) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f610_1px,transparent_1px),linear-gradient(to_bottom,#3b82f610_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
      
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full filter blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full filter blur-[120px] animate-pulse delay-700"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-500 hover:text-emerald-400 mb-8 transition-colors group font-black text-sm tracking-tighter"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          EXIT TO RESIDENT PORTAL
        </Link>

        {/* Main Admin Card */}
        <div className="bg-white/[0.03] backdrop-blur-3xl rounded-[2.5rem] border-2 border-white/10 shadow-2xl overflow-hidden relative">
          {/* Subtle top glow */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
          
          <div className="p-8 sm:p-12">
            {/* Admin Identity */}
            <div className="text-center mb-10">
              <motion.div 
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.7 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-black border-2 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)] mb-6"
              >
                <Shield className="h-10 w-10 text-emerald-500" />
              </motion.div>
              
              <div className="flex items-center justify-center gap-2 mb-2">
                
                <span className="text-xs font-black text-emerald-500 tracking-[0.3em] uppercase">
                  Secure Core
                </span>
              </div>
              
              <h1 className="text-4xl font-black text-white tracking-tighter">
                ADMIN<span className="text-emerald-500">LOGIN</span>
              </h1>
              <p className="mt-3 text-gray-500 text-sm font-bold">
                Authorized Personnel Only
              </p>
            </div>

            {/* Admin Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-emerald-500/70 ml-1 uppercase tracking-widest">Administrator ID</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    disabled={loading}
                    className="w-full bg-black/60 border-2 border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all placeholder:text-gray-700 font-bold"
                    placeholder="admin_id"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-emerald-500/70 ml-1 uppercase tracking-widest">Access Key</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-600 group-focus-within:text-emerald-500 transition-colors" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                    className="w-full bg-black/60 border-2 border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all placeholder:text-gray-700 font-bold"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-black flex items-center gap-3"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                    {error.toUpperCase()}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-black rounded-2xl shadow-[0_20px_40px_rgba(16,185,129,0.2)] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                {loading ? "VERIFYING..." : (
                  <>
                    INITIALIZE SESSION <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>
          </div>

          {/* Bottom Branding */}
          <div className="p-6 bg-black/40 border-t border-white/5 flex items-center justify-center gap-4">
            <div className="flex items-center gap-2 grayscale opacity-50">
              <Building2 className="h-4 w-4 text-white" />
              <span className="text-[10px] font-bold text-white tracking-widest uppercase">HMS System v2.0</span>
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <p className="text-center mt-8 text-gray-600 font-bold text-xs tracking-widest uppercase">
          System monitoring is active. IP logged.
        </p>
      </motion.div>
    </div>
  );
};

export default AdminLogin;