import { 
  Home, 
  Activity, 
  History, 
  Target, 
  User, 
  Settings, 
  LogOut,
  PlusCircle
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen }) => {
  const { logout } = useAuth();

  const menuItems = [
    { icon: <Home size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <Activity size={20} />, label: 'Add Activity', path: '/add-activity' },
    { icon: <History size={20} />, label: 'Activity History', path: '/history' },
    { icon: <Target size={20} />, label: 'My Goals', path: '/goals' },
    { icon: <User size={20} />, label: 'Profile', path: '/profile' },
  ];

  return (
    <aside 
      className={`
        fixed left-0 top-14 h-[calc(100vh-3.5rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 
        transition-all duration-300 z-40 hidden md:block
        ${isOpen ? 'w-64' : 'w-20'}
      `}
    >
      <div className="flex flex-col h-full py-6 px-4">
        <div className="space-y-2 mb-8">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-semibold shadow-sm' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}
              `}
            >
              <div className="min-w-[24px] flex items-center justify-center">
                {item.icon}
              </div>
              <span className={`whitespace-nowrap transition-opacity duration-300 ${!isOpen && 'opacity-0 hidden'}`}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </div>

        <div className="mt-auto space-y-2 border-t border-gray-100 dark:border-gray-800 pt-6">
          <NavLink
            to="/settings"
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
              ${isActive 
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-semibold' 
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}
            `}
          >
            <div className="min-w-[24px] flex items-center justify-center">
              <Settings size={20} />
            </div>
            <span className={`whitespace-nowrap transition-opacity duration-300 ${!isOpen && 'opacity-0 hidden'}`}>
              Settings
            </span>
          </NavLink>
          
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-200"
          >
            <div className="min-w-[24px] flex items-center justify-center">
              <LogOut size={20} />
            </div>
            <span className={`whitespace-nowrap transition-opacity duration-300 ${!isOpen && 'opacity-0 hidden'}`}>
              Logout
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
