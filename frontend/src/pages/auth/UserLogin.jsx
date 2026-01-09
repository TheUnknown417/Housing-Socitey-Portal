import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, ArrowLeft, Building2, LogIn, Sparkles, ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';

const UserLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('login');
  const [resetCode, setResetCode] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);

    if (email === 'admin' || email === 'admin@society.com') {
      setError('Admin login is not available here. Please use /admin');
      setLoading(false);
      return;
    }

    const result = await login(email, password);

    if (result.success) {
      setLoading(false);
      setTimeout(() => {
        if (result.user?.role === 'admin') {
          navigate('/admin/overview', { replace: true });
        } else {
          navigate('/resident/overview', { replace: true });
        }
      }, 50);
    } else {
      setError(result.message || 'Invalid email or password');
      setLoading(false);
    }
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);
    try {
      const response = await axiosInstance.post('/auth/forgot-password', { email });
      const code = response.data?.data?.code;
      
      if (code) {
        setInfo(`Reset code sent! Your code is: ${code}`);
        setResetCode(code);
      } else {
        setInfo('Reset code sent to your email (valid for 15 minutes).');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send reset code');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);
    try {
      await axiosInstance.post('/auth/reset-password', {
        email,
        code: resetCode,
        newPassword: resetPassword,
      });
      setInfo('Password reset successful. You can log in now.');
      setMode('login');
      setResetCode('');
      setResetPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Shared Background from Landing Page */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98115_1px,transparent_1px),linear-gradient(to_bottom,#10b98115_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-teal-500/20 rounded-full filter blur-3xl animate-pulse animation-delay-2000"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-400 mb-8 transition-colors group font-bold">
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {/* Form Card */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl overflow-hidden">
          <div className="p-8 sm:p-10">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="inline-block p-4 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-xl shadow-emerald-500/40 mb-6"
              >
                <Building2 className="h-10 w-10 text-white" />
              </motion.div>
              <h1 className="text-4xl font-black text-white tracking-tight mb-2">
                {mode === 'login' ? 'Welcome Back' : 'Reset Access'}
              </h1>
              <p className="text-emerald-400 font-bold uppercase tracking-widest text-xs">
                Resident Management System
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="flex p-1 bg-black/40 rounded-2xl border border-emerald-500/20 mb-8">
              <button
                onClick={() => { setMode('login'); setError(''); setInfo(''); }}
                className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${mode === 'login' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'text-gray-400 hover:text-white'}`}
              >
                SIGN IN
              </button>
              <button
                onClick={() => { setMode('forgot'); setError(''); setInfo(''); }}
                className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${mode === 'forgot' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'text-gray-400 hover:text-white'}`}
              >
                FORGOT
              </button>
            </div>

            {/* Dynamic Forms */}
            <AnimatePresence mode="wait">
              {mode === 'login' ? (
                <motion.form
                  key="login"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-black text-gray-300 ml-1">Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500 group-focus-within:text-emerald-400 transition-colors" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-black/40 border-2 border-emerald-500/20 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all placeholder:text-gray-600"
                        placeholder="name@society.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-gray-300 ml-1">Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500 group-focus-within:text-emerald-400 transition-colors" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full bg-black/40 border-2 border-emerald-500/20 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-all placeholder:text-gray-600"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500 text-white font-black rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                  >
                    {loading ? "AUTHENTICATING..." : (
                      <>
                        SIGN IN <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="forgot"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <form onSubmit={handleSendCode} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-black text-gray-300 ml-1">Registered Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-black/40 border-2 border-emerald-500/20 rounded-xl py-4 px-4 text-white focus:outline-none focus:border-emerald-500 transition-all placeholder:text-gray-600"
                        placeholder="your@email.com"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-black rounded-xl border border-emerald-500/30 transition-all flex items-center justify-center gap-2"
                    >
                      <Sparkles className="h-4 w-4 text-emerald-400" />
                      SEND CODE
                    </motion.button>
                  </form>

                  <div className="relative py-4">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-emerald-500/20"></div></div>
                    <div className="relative flex justify-center text-xs uppercase"><span className="bg-black px-2 text-gray-500 font-bold tracking-widest">Verify & Reset</span></div>
                  </div>

                  <form onSubmit={handleResetPassword} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Code"
                        value={resetCode}
                        onChange={(e) => setResetCode(e.target.value)}
                        className="w-full bg-black/40 border-2 border-emerald-500/20 rounded-xl py-4 px-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
                      />
                      <input
                        type="password"
                        placeholder="New Pass"
                        value={resetPassword}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-black/40 border-2 border-emerald-500/20 rounded-xl py-4 px-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.4)" }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-emerald-500 text-white font-black rounded-xl shadow-xl flex items-center justify-center gap-2"
                    >
                      <KeyRound className="h-5 w-5" />
                      RESET PASSWORD
                    </motion.button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Feedback Messages */}
            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-400 text-sm font-bold flex items-center gap-2"
                >
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  {error}
                </motion.div>
              )}
              {info && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 text-sm font-bold flex items-center gap-2"
                >
                  <ShieldCheck className="h-4 w-4" />
                  {info}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="p-6 bg-white/5 border-t border-emerald-500/20 text-center">
            <p className="text-gray-400 font-bold text-sm">
              New to the society?{' '}
              <Link to="/register" className="text-emerald-400 hover:text-emerald-300 hover:underline transition-all">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UserLogin;