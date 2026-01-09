import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { ShieldCheck, Building2 } from 'lucide-react';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(identifier, password);

    if (result.success) {
      const role = result.user?.role === 'admin' ? 'admin' : 'resident';
      navigate(role === 'admin' ? '/admin/overview' : '/resident/overview');
    } else {
      setError(result.message || 'Login failed');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-5 min-h-screen">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="hidden lg:flex flex-col justify-between p-12 bg-white/5 backdrop-blur-xl border-r border-white/10"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm">
              <ShieldCheck className="h-4 w-4" />
              Enterprise-grade security
            </div>
            <h1 className="text-4xl font-semibold leading-tight">
              Housing Society control center for admins and residents.
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              Manage announcements, bills, visitors, and community operations from a single, secure workspace.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Role-aware access', desc: 'Admin & resident dashboards' },
                { title: 'Paperless billing', desc: 'Track payments and dues' },
                { title: 'Visitor security', desc: 'Approve in advance' },
                { title: 'Growth analytics', desc: 'Society health insights' },
              ].map((item) => (
                <Card key={item.title} className="p-4 bg-white/5 border-white/10 text-white">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-slate-300 mt-1">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <span className="p-2 rounded-lg bg-white/10">
              <Building2 className="h-5 w-5" />
            </span>
            Emerald Residency • 312 units
          </div>
        </motion.div>

        <div className="lg:col-span-2 flex items-center justify-center p-6 sm:p-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full max-w-lg space-y-6"
          >
            <div className="space-y-2 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Access Portal</p>
              <h1 className="text-3xl font-semibold">Sign in securely</h1>
              <p className="text-slate-300 text-sm">
                Admin credentials: username <span className="font-semibold text-white">admin</span> / password{' '}
                <span className="font-semibold text-white">admin</span>
              </p>
            </div>

            <Card className="p-8 bg-white text-slate-900 shadow-2xl border border-slate-100/80">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="identifier">Email or username</Label>
                  <Input
                    id="identifier"
                    type="text"
                    placeholder="admin or name@example.com"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                    {error}
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Signing in...' : 'Continue'}
                </Button>
              </form>

              <div className="text-center text-sm text-muted-foreground mt-6">
                New resident?{' '}
                <Link to="/register" className="text-primary hover:underline font-medium">
                  Create an account
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
