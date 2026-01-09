import { Bell, Search, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Topbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    if (user?.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/login');
    }
  };

  const getInitials = (name) =>
    name
      ?.split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'U';

  const pageTitle = location.pathname
    .split('/')
    .slice(-1)[0]
    ?.replace('-', ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase()) || 'Dashboard';

  return (
    <header className="h-18 border-b border-gray-200/70 bg-white/85 backdrop-blur-xl sticky top-0 z-30 shadow-sm w-full">
      <div className="h-full px-4 lg:px-8 flex items-center justify-between gap-4 w-full max-w-full">
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
              Welcome back
            </p>
            <h2 className="text-2xl font-bold text-gray-900 capitalize truncate">
              {user.name.split(' ')[0]}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-50 px-4 py-2 rounded-xl gap-3 border border-gray-200 focus-within:border-blue-300 focus-within:bg-white transition-all shadow-inner">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              className="bg-transparent text-sm focus:outline-none w-64 placeholder:text-gray-400 text-gray-700"
              placeholder="Search residents, bills..."
            />
          </div>

          {/* Notifications */}
          <button className="relative flex items-center justify-center w-11 h-11 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200">
            <Bell className="h-5 w-5 text-gray-600" />
            <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {/* User Menu */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-semibold text-gray-900 leading-tight">
                {user?.name || 'User'}
              </span>
              <span className="text-xs text-gray-500 leading-tight">
                {user?.role === 'admin' ? 'Administrator' : 'Resident'}
              </span>
            </div>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold shadow-lg">
              {getInitials(user?.name)}
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-sm transition-colors border border-red-200"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
