import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  ArrowLeft,
  UserPlus,
  Mail,
  Lock,
  Phone,
  Building,
  Home,
} from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    houseNumber: '',
    block: '',
    phone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const blocks = ['A', 'B', 'C', 'D', 'AA'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.houseNumber && !formData.block) {
      setError('Please select a block for your house number');
      setLoading(false);
      return;
    }

    if (formData.block && !formData.houseNumber) {
      setError('Please enter a house number for the selected block');
      setLoading(false);
      return;
    }

    const result = await register({
      ...formData,
      houseNumber: formData.houseNumber.trim(),
    });

    if (result.success) {
      navigate('/resident/overview', { replace: true });
    } else {
      setError(result.message || 'Registration failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98120_1px,transparent_1px),linear-gradient(to_bottom,#10b98120_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl relative z-10"
      >
        {/* Back */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-400 mb-8 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        {/* Card */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border-2 border-emerald-500/30 shadow-2xl p-10">
          {/* Header */}
          <div className="text-center mb-10 space-y-4">
            <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-xl">
              <UserPlus className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-black text-white">Create Account</h1>
            <p className="text-gray-400">
              Register to access society services
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name + Email */}
            <div className="grid md:grid-cols-2 gap-5">
              <Input icon={UserPlus} name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} disabled={loading} />
              <Input icon={Mail} name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} disabled={loading} />
            </div>

            {/* House */}
            <div>
              <div className="grid grid-cols-3 gap-4">
                <Input icon={Home} name="houseNumber" placeholder="House No" value={formData.houseNumber} onChange={handleChange} disabled={loading} className="col-span-2" />
                <div className="relative">
                  <Building className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-400" />
                  <select
                    name="block"
                    value={formData.block}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/10 border-2 border-emerald-500/30 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="" className="text-gray-800 bg-white">
                      Block
                    </option>
                    {blocks.map((b) => (
                      <option
                        key={b}
                        value={b}
                        className="text-gray-900 bg-white"
                      >
                        {b}
                      </option>
                    ))}
                  </select>

                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Example: 280-A
              </p>
            </div>

            {/* Phone + Password */}
            <div className="grid md:grid-cols-2 gap-5">
              <Input icon={Phone} name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} disabled={loading} />
              <Input icon={Lock} name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} disabled={loading} />
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-red-400 text-sm">
                {error}
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500 text-white font-black rounded-2xl shadow-2xl shadow-emerald-500/60"
            >
              {loading ? 'Creating Account...' : 'Register'}
            </motion.button>
          </form>

          {/* Footer */}
          <p className="text-center text-gray-400 text-sm mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-400 font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const Input = ({ icon: Icon, className = '', ...props }) => (
  <div className={`relative ${className}`}>
    <Icon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-400" />
    <input
      {...props}
      required
      className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/10 border-2 border-emerald-500/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
    />
  </div>
);

export default Register;
