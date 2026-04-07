import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, LogOut, ChevronRight, Zap, Award, Target, Settings, Bell, Fingerprint } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user, logout } = useAuth();

  const stats = [
    { label: 'Workouts', value: '24', icon: <Zap size={20} className="text-yellow-500" />, bg: 'bg-yellow-500/10' },
    { label: 'Achievements', value: '12', icon: <Award size={20} className="text-primary-500" />, bg: 'bg-primary-500/10' },
    { label: 'Active Goals', value: '3', icon: <Target size={20} className="text-emerald-500" />, bg: 'bg-emerald-500/10' },
  ];

  const sections = [
    { icon: <Settings size={20} />, label: 'Account Settings', description: 'Update your profile and email' },
    { icon: <Shield size={20} />, label: 'Privacy & Security', description: 'Password and authentication' },
    { icon: <Bell size={20} />, label: 'Notifications', description: 'Email and push alerts' },
    { icon: <Fingerprint size={20} />, label: 'Data & Privacy', description: 'Manage your active data' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-10">
      {/* Header / Avatar */}
      <div className="relative overflow-hidden p-8 sm:p-12 rounded-[3.5rem] bg-gradient-to-br from-gray-900 to-black text-white shadow-2xl flex flex-col items-center">
        <div className="relative mb-6">
          <div className="w-32 h-32 rounded-full p-1.5 bg-gradient-to-br from-primary-500 to-blue-600 shadow-2xl shadow-primary-500/50">
            <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden">
              <User size={64} className="text-primary-600" />
            </div>
          </div>
          <div className="absolute bottom-1 right-1 w-8 h-8 bg-emerald-500 border-4 border-black rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
          </div>
        </div>
        
        <h2 className="text-3xl font-black mb-1">{user?.name}</h2>
        <div className="flex items-center gap-2 text-gray-400 font-medium">
          <Mail size={16} />
          <span>{user?.email}</span>
        </div>

        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600 opacity-10 -mr-20 -mt-20 rounded-full blur-3xl"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm text-center flex flex-col items-center gap-2">
            <div className={`p-3 rounded-2xl ${stat.bg}`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-black text-gray-900 dark:text-white leading-none">{stat.value}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Settings Sections */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold ml-2">Personal Settings</h3>
        <div className="grid grid-cols-1 gap-3">
          {sections.map((section) => (
            <button key={section.label} className="group flex items-center gap-5 p-5 rounded-[2rem] bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:shadow-primary-500/5 hover:-translate-y-0.5 transition-all outline-none">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 text-gray-400 group-hover:text-primary-600 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 flex items-center justify-center transition-colors">
                {section.icon}
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-gray-900 dark:text-white">{section.label}</p>
                <p className="text-sm text-gray-500">{section.description}</p>
              </div>
              <ChevronRight size={20} className="text-gray-300 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="pt-4 px-2">
        <button 
          onClick={logout}
          className="w-full flex items-center justify-center gap-4 p-5 rounded-[2rem] bg-red-50 dark:bg-red-950/20 text-red-600 font-bold hover:bg-red-100 dark:hover:bg-red-900/30 transition-all border border-red-100 dark:border-red-900/20 active:scale-[0.98]"
        >
          <LogOut size={24} />
          Sign Out of Account
        </button>
      </div>
    </div>
  );
};

export default Profile;
