import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Megaphone,
  FileText,
  Users,
  AlertTriangle,
  Home,
  LineChart,
  User,
  ShieldCheck,
} from 'lucide-react';
import Landing from './pages/auth/Landing.jsx';
import UserLogin from './pages/auth/UserLogin.jsx';
import Register from './pages/auth/Register.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';

// Admin pages
import AdminOverview from './pages/admin/Overview.jsx';
import AdminAnnouncements from './pages/admin/Announcements.jsx';
import AdminBills from './pages/admin/Bills.jsx';
import AdminResidents from './pages/admin/Residents.jsx';
import AdminComplaints from './pages/admin/Complaints.jsx';
import AdminProperties from './pages/admin/Properties.jsx';
import SocietyGrowth from './pages/admin/SocietyGrowth.jsx';

// Resident pages
import ResidentOverview from './pages/resident/Overview.jsx';
import ResidentAnnouncements from './pages/resident/Announcements.jsx';
import ResidentBills from './pages/resident/Bills.jsx';
import ResidentComplaints from './pages/resident/Complaints.jsx';
import ResidentProperties from './pages/resident/Properties.jsx';
import ResidentProfile from './pages/resident/Profile.jsx';
import ResidentNOC from './pages/resident/NOC.jsx';

const adminNav = [
  { name: 'Overview', href: '/admin/overview', icon: LayoutDashboard },
  { name: 'Announcements', href: '/admin/announcements', icon: Megaphone },
  { name: 'Bills', href: '/admin/bills', icon: FileText },
  { name: 'Residents', href: '/admin/residents', icon: Users },
  { name: 'Complaints', href: '/admin/complaints', icon: AlertTriangle },
  { name: 'Properties', href: '/admin/properties', icon: Home },
  { name: 'Society Growth', href: '/admin/society-growth', icon: LineChart },
];

const residentNav = [
  { name: 'Overview', href: '/resident/overview', icon: LayoutDashboard },
  { name: 'Announcements', href: '/resident/announcements', icon: Megaphone },
  { name: 'Bills', href: '/resident/bills', icon: FileText },
  { name: 'Complaints', href: '/resident/complaints', icon: AlertTriangle },
  { name: 'Properties', href: '/resident/properties', icon: Home },
  { name: 'NOC', href: '/resident/noc', icon: ShieldCheck },
  { name: 'Profile', href: '/resident/profile', icon: User },
];

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<Landing />} />
      
      {/* Auth Routes */}
      <Route path="/login" element={<UserLogin />} />
      <Route path="/register" element={<Register />} />
      
      {/* Admin Routes */}
      <Route path="/admin">
        <Route index element={<AdminRoute />} />
        <Route
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout navItems={adminNav} brand="Admin Command Center" />
            </ProtectedRoute>
          }
        >
          <Route path="overview" element={<AdminOverview />} />
          <Route path="announcements" element={<AdminAnnouncements />} />
          <Route path="bills" element={<AdminBills />} />
          <Route path="residents" element={<AdminResidents />} />
          <Route path="complaints" element={<AdminComplaints />} />
          <Route path="properties" element={<AdminProperties />} />
          <Route path="society-growth" element={<SocietyGrowth />} />
        </Route>
      </Route>

      {/* Resident Dashboard Routes */}
      <Route
        path="/resident"
        element={
          <ProtectedRoute allowedRoles={['resident']}>
            <DashboardLayout navItems={residentNav} brand="Resident Portal" />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/resident/overview" replace />} />
        <Route path="overview" element={<ResidentOverview />} />
        <Route path="announcements" element={<ResidentAnnouncements />} />
        <Route path="bills" element={<ResidentBills />} />
        <Route path="complaints" element={<ResidentComplaints />} />
        <Route path="properties" element={<ResidentProperties />} />
        <Route path="noc" element={<ResidentNOC />} />
        <Route path="profile" element={<ResidentProfile />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
