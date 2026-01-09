import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar = ({ items = [], brand = 'Society Portal' }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 rounded-xl bg-white/80 backdrop-blur border border-gray-200 shadow-lg"
        aria-label="Toggle navigation"
      >
        {isMobileOpen ? <X className="h-5 w-5 text-gray-700" /> : <Menu className="h-5 w-5 text-gray-700" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/70 shadow-2xl transition-transform duration-300 ease-in-out flex flex-col',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Header */}
        <div className="h-18 flex items-center justify-between px-5 border-b border-gray-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-sm">
          <div className="space-y-0.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-200/80 font-semibold">
              Housing Society
            </p>
            <h2 className="text-lg font-semibold leading-tight">{brand}</h2>
          </div>
          <span className="px-3 py-1 text-[11px] rounded-full bg-white/10 border border-white/20 text-white font-semibold shadow-lg">
            Secure
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto bg-gradient-to-b from-white/70 via-white/50 to-white/70">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={({ isActive: navIsActive }) =>
                  cn(
                    'group flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-semibold transition-all duration-200 border border-transparent',
                    navIsActive
                      ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-[0_10px_35px_-18px_rgba(30,41,59,0.8)] border-slate-200/20'
                      : 'text-gray-700 hover:bg-white/80 hover:text-slate-900 hover:border-gray-200'
                  )
                }
              >
                {Icon && (
                  <span className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-lg transition-all',
                    'group-hover:scale-105',
                    isActive ? 'bg-white/15 text-white border border-white/20' : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                  )}>
                    <Icon className="h-5 w-5" />
                  </span>
                )}
                <div className="flex-1">{item.name}</div>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-200/60 bg-white/70 backdrop-blur">
            <div className="text-xs text-gray-600 leading-tight">
              Need assistance?{" "}
              <span className="text-gray-900 font-semibold">support@society.com</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
