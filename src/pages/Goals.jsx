import { useState, useEffect } from 'react';
import API from '../api/axios';
import { Target, TrendingUp, Award, Plus, Loader2, Edit2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ goalType: 'Calories', targetValue: '' });

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const { data } = await API.get('/goals');
      setGoals(data);
    } catch (error) {
      console.error('Error fetching goals:', error);
    }
    setLoading(false);
  };

  const handleAddGoal = async (e) => {
    e.preventDefault();
    try {
      await API.post('/goals', formData);
      toast.success('Goal created successfully!');
      fetchGoals();
      setShowForm(false);
      setFormData({ goalType: 'Calories', targetValue: '' });
    } catch (error) {
      toast.error('Failed to create goal');
    }
  };

  const handleDeleteGoal = async (id) => {
    try {
      await API.delete(`/goals/${id}`);
      toast.success('Goal deleted');
      fetchGoals();
    } catch (error) {
      toast.error('Failed to delete goal');
    }
  };

  const getProgressColor = (percent) => {
    if (percent < 30) return 'bg-red-500';
    if (percent < 70) return 'bg-yellow-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-1">Weekly Goals</h2>
          <p className="text-gray-500 dark:text-gray-400">Track your progress and stay motivated</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="p-3 bg-primary-600 text-white rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20"
        >
          <Plus size={24} />
        </button>
      </div>

      {showForm && (
        <motion.form 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleAddGoal} 
          className="p-6 rounded-[2rem] bg-white dark:bg-gray-900 border border-primary-500/20 shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 ml-1">Goal Type</label>
              <select 
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary-500 outline-none"
                value={formData.goalType}
                onChange={(e) => setFormData({ ...formData, goalType: e.target.value })}
              >
                <option value="Calories">Calories (kcal)</option>
                <option value="Duration">Duration (min)</option>
                <option value="Distance">Distance (km)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 ml-1">Target Value</label>
              <input 
                type="number" 
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-primary-500 outline-none"
                placeholder="eg. 2000"
                value={formData.targetValue}
                onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
              />
            </div>
            <div className="md:col-span-2 pt-2">
              <button className="w-full bg-primary-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-primary-700 transition-all">
                Set Goal
              </button>
            </div>
          </div>
        </motion.form>
      )}

      {loading ? (
        <div className="flex justify-center flex-col items-center py-20 gap-4">
          <Loader2 className="animate-spin text-primary-600" size={40} />
          <p className="text-gray-500">Calculating your progress...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {goals.map((goal) => {
            const percent = Math.min(Math.round((goal.currentProgress / goal.targetValue) * 100), 100);
            return (
              <motion.div 
                layout
                key={goal._id} 
                className="p-6 sm:p-8 rounded-[2.5rem] bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-4 items-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-900/20 text-primary-600 flex items-center justify-center">
                      <Target size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{goal.goalType} Goal</h3>
                      <p className="text-gray-500 text-sm">Target: {goal.targetValue} {goal.goalType === 'Calories' ? 'kcal' : goal.goalType === 'Duration' ? 'min' : 'km'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleDeleteGoal(goal._id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-gray-900 dark:text-white">{goal.currentProgress}</span>
                      <span className="text-sm font-bold text-gray-400 uppercase tracking-tighter">Done</span>
                    </div>
                    <div className="text-right">
                      <span className={`text-sm font-black px-3 py-1 rounded-full ${percent === 100 ? 'bg-emerald-500 text-white' : 'text-gray-500 bg-gray-100 dark:bg-gray-800'}`}>
                        {percent}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="h-4 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${getProgressColor(percent)}`}
                    ></motion.div>
                  </div>
                </div>

                {percent >= 100 ? (
                  <div className="mt-6 flex items-center gap-3 text-emerald-500 bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/20">
                    <Award size={20} />
                    <p className="text-sm font-bold">Goal Achieved! You did it! 🏆</p>
                  </div>
                ) : (
                  <div className="mt-6 flex items-center gap-3 text-red-500 bg-red-500/10 p-4 rounded-2xl border border-red-500/20">
                    <TrendingUp size={20} />
                    <p className="text-sm font-bold">You haven't achieved this goal yet. Try to achieve it! 💪</p>
                  </div>
                )}
              </motion.div>
            );
          })}

          {goals.length === 0 && (
            <div className="py-20 text-center bg-white dark:bg-gray-900 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[2.5rem] flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-300">
                <Target size={32} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">No active goals</h4>
                <p className="text-gray-500 text-sm max-w-[250px] mx-auto">Set your first goal to start tracking your progress this week.</p>
              </div>
              <button 
                onClick={() => setShowForm(true)}
                className="mt-2 px-6 py-2 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20"
              >
                Set a Goal
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Goals;
