import { Home, History, Target, Plus, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 px-6 py-2 md:hidden z-50">
      <div className="flex justify-between items-center max-w-md mx-auto relative">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary-600' : 'text-gray-500'}`}
        >
          <Home size={22} />
          <span className="text-[10px] font-medium">Home</span>
        </NavLink>

        <NavLink 
          to="/history" 
          className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary-600' : 'text-gray-500'}`}
        >
          <History size={22} />
          <span className="text-[10px] font-medium">History</span>
        </NavLink>

        <div className="relative -top-6">
          <NavLink 
            to="/add-activity" 
            className="w-14 h-14 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-primary-500/50 border-4 border-white dark:border-gray-900"
          >
            <Plus size={28} />
          </NavLink>
        </div>

        <NavLink 
          to="/goals" 
          className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary-600' : 'text-gray-500'}`}
        >
          <Target size={22} />
          <span className="text-[10px] font-medium">Goals</span>
        </NavLink>

        <NavLink 
          to="/profile" 
          className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary-600' : 'text-gray-500'}`}
        >
          <User size={22} />
          <span className="text-[10px] font-medium">Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default BottomNav;
