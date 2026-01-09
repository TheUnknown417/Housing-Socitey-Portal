import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const DashboardLayout = ({ navItems, brand }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex w-full">
      {/* 1. Sidebar stays as is */}
      <Sidebar items={navItems} brand={brand} />

      {/* 2. THE FIX: 
         - Ensure flex-1 is used to take up ALL remaining space.
         - Changed lg:ml-64 to match exactly the width of your sidebar.
         - Removed max-w-full and overflow-hidden which can sometimes interfere with flex-grow.
      */}
      <div className="flex-1 flex flex-col min-h-screen">
        <Topbar />
        
        {/* 3. THE CONTENT ALIGNMENT:
           - Removed the "max-w-[1680px]" container which causes centering/gaps.
           - Used w-full to ensure it touches the sidebar boundary.
        */}
        <main className="flex-1 overflow-y-auto w-full">
          <div className="p-4 md:p-6 lg:p-10 w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;