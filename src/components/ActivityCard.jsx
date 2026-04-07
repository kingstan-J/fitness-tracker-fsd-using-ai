import { Calendar, Clock, MapPin, Flame, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';

const ActivityCard = ({ activity, onEdit, onDelete }) => {
  const { activityType, duration, distance, caloriesBurned, date, notes } = activity;

  const getActivityIcon = (type) => {
    switch (type) {
      case 'Running': return '🏃';
      case 'Walking': return '🚶';
      case 'Cycling': return '🚴';
      case 'Gym': return '🏋️';
      case 'Yoga': return '🧘';
      case 'Swimming': return '🏊';
      default: return '🔥';
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'Running': return 'bg-orange-100 dark:bg-orange-900/20 text-orange-600';
      case 'Cycling': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-600';
      case 'Gym': return 'bg-purple-100 dark:bg-purple-900/20 text-purple-600';
      case 'Yoga': return 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600';
      default: return 'bg-primary-100 dark:bg-primary-900/20 text-primary-600';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="group p-4 sm:p-5 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-primary-500/30 transition-all duration-300"
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl ${getBgColor(activityType)}`}>
          {getActivityIcon(activityType)}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h4 className="font-bold text-gray-900 dark:text-white truncate">{activityType}</h4>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Calendar size={12} />
              {new Date(date).toLocaleDateString()}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
            <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <Clock size={14} className="text-primary-500" />
              <span>{duration} min</span>
            </div>
            {distance > 0 && (
              <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                <MapPin size={14} className="text-blue-500" />
                <span>{distance} km</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <Flame size={14} className="text-orange-500" />
              <span>{caloriesBurned} kcal</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(activity)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-primary-500">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>
      {notes && (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 italic line-clamp-1 pl-16 border-l-2 border-gray-100 dark:border-gray-800 ml-7">
          "{notes}"
        </p>
      )}
    </motion.div>
  );
};

export default ActivityCard;
