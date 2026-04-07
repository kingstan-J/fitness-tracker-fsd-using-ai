import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { 
  PlusCircle, 
  Clock, 
  MapPin, 
  Flame, 
  Calendar, 
  FileText,
  Activity as ActivityIcon,
  ChevronRight,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const AddActivity = () => {
  const [formData, setFormData] = useState({
    activityType: 'Running',
    duration: '',
    distance: '',
    caloriesBurned: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const activityTypes = ['Running', 'Walking', 'Cycling', 'Gym', 'Yoga', 'Swimming', 'Others'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/activities', formData);
      toast.success('Activity added successfully!');

      // Check for newly completed goals
      if (data.newlyCompletedGoals && data.newlyCompletedGoals.length > 0) {
        data.newlyCompletedGoals.forEach(goal => {
          toast.success(`🏆 Goal Achieved: ${goal.goalType} Target!`, {
            duration: 6000,
            icon: '🎉',
            style: {
              borderRadius: '1rem',
              background: '#10b981',
              color: '#fff',
              fontWeight: 'bold'
            }
          });
        });
      }

      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add activity');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Add Activity</h2>
        <div className="p-3 bg-primary-100 dark:bg-primary-900/20 text-primary-600 rounded-2xl">
          <PlusCircle size={24} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Activity Selection */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold ml-1 flex items-center gap-2">
            <ActivityIcon size={16} className="text-primary-500" />
            Activity Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {activityTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, activityType: type })}
                className={`
                  p-4 rounded-2xl border-2 transition-all text-sm font-bold
                  ${formData.activityType === type 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600' 
                    : 'border-transparent bg-white dark:bg-gray-900 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'}
                `}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1 flex items-center gap-2">
            <Clock size={16} className="text-emerald-500" />
            Duration (min)
          </label>
          <input
            type="number"
            required
            placeholder="eg. 45"
            className="w-full px-5 py-4 rounded-3xl bg-white dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 text-gray-900 dark:text-white outline-none transition-all shadow-sm"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
          />
        </div>

        {/* Distance */}
        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1 flex items-center gap-2">
            <MapPin size={16} className="text-blue-500" />
            Distance (km)
          </label>
          <input
            type="number"
            step="0.01"
            placeholder="eg. 5.2 (optional)"
            className="w-full px-5 py-4 rounded-3xl bg-white dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 text-gray-900 dark:text-white outline-none transition-all shadow-sm"
            value={formData.distance}
            onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
          />
        </div>

        {/* Calories Burned */}
        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1 flex items-center gap-2">
            <Flame size={16} className="text-orange-500" />
            Calories Burned
          </label>
          <input
            type="number"
            required
            placeholder="eg. 350"
            className="w-full px-5 py-4 rounded-3xl bg-white dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 text-gray-900 dark:text-white outline-none transition-all shadow-sm"
            value={formData.caloriesBurned}
            onChange={(e) => setFormData({ ...formData, caloriesBurned: e.target.value })}
          />
        </div>

        {/* Date Selection */}
        <div className="space-y-2">
          <label className="text-sm font-semibold ml-1 flex items-center gap-2">
            <Calendar size={16} className="text-purple-500" />
            Date
          </label>
          <input
            type="date"
            required
            className="w-full px-5 py-4 rounded-3xl bg-white dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 text-gray-900 dark:text-white outline-none transition-all shadow-sm"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>

        {/* Notes */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold ml-1 flex items-center gap-2">
            <FileText size={16} className="text-gray-400" />
            Notes (Optional)
          </label>
          <textarea
            placeholder="Tell us about your workout..."
            className="w-full px-5 py-4 rounded-3xl bg-white dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 text-gray-900 dark:text-white outline-none transition-all shadow-sm min-h-[120px] resize-none"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          ></textarea>
        </div>

        {/* Submit */}
        <div className="md:col-span-2 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-700 hover:to-blue-700 text-white font-bold py-5 rounded-3xl shadow-xl shadow-primary-500/20 transition-all flex items-center justify-center gap-4 text-lg active:scale-[0.98]"
          >
            {loading ? <Loader2 className="animate-spin" size={24} /> : (
              <>
                Save Activity
                <ChevronRight size={24} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddActivity;
