import { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Circle, Flame, Clock, MapPin, Zap, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import API from '../api/axios';

const WeeklySummary = () => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    fetchWeeklySummary();
  }, []);

  const fetchWeeklySummary = async () => {
    try {
      const { data } = await API.get('/activities/weekly-summary');
      setWeeklyData(data);
      calculateStreak(data);
    } catch (error) {
      console.error('Error fetching weekly summary:', error);
    }
    setLoading(false);
  };

  const calculateStreak = (data) => {
    let currentStreak = 0;
    const today = new Date().toISOString().split('T')[0];
    
    // Reverse find from today or yesterday
    const todayIndex = data.findIndex(d => d.date === today);
    const startIndex = todayIndex !== -1 ? todayIndex : data.length - 1;

    for (let i = startIndex; i >= 0; i--) {
      if (data[i].status === 'Completed') {
        currentStreak++;
      } else if (i < startIndex) {
        // If we found a gap before today, break
        break;
      }
    }
    setStreak(currentStreak);
  };

  const getActivityIcon = (type) => {
    if (!type) return <Circle className="text-gray-300" />;
    const t = type.toLowerCase();
    if (t.includes('run')) return <Zap className="text-orange-500" />;
    if (t.includes('walk')) return <MapPin className="text-emerald-500" />;
    if (t.includes('gym') || t.includes('workout')) return <Zap className="text-primary-500" />;
    if (t.includes('cycl')) return <Zap className="text-blue-500" />;
    return <Zap className="text-purple-500" />;
  };

  if (loading) {
    return (
      <div className="h-48 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50 rounded-[2rem] border-2 border-dashed border-gray-100 dark:border-gray-800">
        <div className="animate-pulse flex flex-col items-center gap-2">
          <Calendar className="text-gray-300 animate-bounce" size={32} />
          <p className="text-gray-400 font-medium">Crunching your weekly stats...</p>
        </div>
      </div>
    );
  }

  const todayDate = new Date().toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end px-1">
        <div>
          <h3 className="text-2xl font-bold flex items-center gap-2">
            Weekly Summary
            {streak > 0 && (
              <span className="flex items-center gap-1 text-sm bg-orange-500 text-white px-3 py-1 rounded-full animate-bounce">
                <Zap size={14} fill="currentColor" />
                {streak} Day Streak!
              </span>
            )}
          </h3>
          <p className="text-gray-500 text-sm">Your activity from Monday to Sunday</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {weeklyData.map((day, index) => {
          const isToday = day.date === todayDate;
          const isCompleted = day.status === 'Completed';

          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={day.date}
              className={`
                relative p-5 rounded-[2rem] border-2 transition-all duration-300
                ${isToday 
                  ? 'bg-primary-600 border-primary-500 text-white shadow-xl shadow-primary-500/30 ring-4 ring-primary-500/10' 
                  : isCompleted
                    ? 'bg-white dark:bg-gray-900 border-emerald-500/20 shadow-sm hover:shadow-md'
                    : 'bg-gray-50/50 dark:bg-gray-900/50 border-transparent text-gray-400 opacity-80'}
              `}
            >
              <div className="flex flex-col h-full justify-between gap-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className={`text-xs font-black uppercase tracking-widest ${isToday ? 'text-primary-100' : 'text-gray-400'}`}>
                      {day.day.substring(0, 3)}
                    </p>
                    <h4 className={`text-lg font-bold ${isToday ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                      {new Date(day.date).getDate()}
                    </h4>
                  </div>
                  <div className={`
                    w-10 h-10 rounded-xl flex items-center justify-center
                    ${isToday ? 'bg-white/20' : isCompleted ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-gray-100 dark:bg-gray-800'}
                  `}>
                    {isCompleted ? (
                      <CheckCircle2 size={20} className={isToday ? 'text-white' : 'text-emerald-500'} />
                    ) : (
                      <Circle size={20} className="text-gray-300" />
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {isCompleted ? (
                    <>
                      <div className="space-y-1">
                        <p className={`text-[10px] font-bold uppercase ${isToday ? 'text-primary-100' : 'text-gray-400'}`}>Activity</p>
                        <p className="text-sm font-bold truncate">{day.activityType}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-1">
                          <Flame size={12} className={isToday ? 'text-orange-300' : 'text-orange-500'} />
                          <span className="text-[11px] font-black">{day.caloriesBurned}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={12} className={isToday ? 'text-blue-200' : 'text-blue-500'} />
                          <span className="text-[11px] font-black">{day.duration}m</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="py-2">
                      <p className="text-[11px] font-medium leading-tight">No activity logged yet</p>
                    </div>
                  )}
                </div>

                {isToday && !isCompleted && (
                  <button className="mt-2 w-full py-2 bg-white text-primary-600 rounded-xl text-xs font-bold hover:bg-primary-50 transition-colors">
                    Log Today
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default WeeklySummary;
