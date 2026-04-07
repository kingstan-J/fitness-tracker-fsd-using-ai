import { useState, useEffect } from 'react';
import { Activity, Flame, Clock, MapPin, Zap } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import ChartWrapper from '../components/ChartWrapper';
import ActivityCard from '../components/ActivityCard';
import WeeklySummary from '../components/WeeklySummary';
import API from '../api/axios';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const { data } = await API.get('/activities');
        setActivities(data);
      } catch (error) {
        console.error('Error fetching activities:', error);
      }
      setLoading(false);
    };

    fetchActivities();
  }, []);

  const totalCalories = activities.reduce((sum, a) => sum + a.caloriesBurned, 0);
  const totalDuration = activities.reduce((sum, a) => sum + a.duration, 0);
  const totalDistance = activities.reduce((sum, a) => sum + (a.distance || 0), 0).toFixed(1);

  // Mock data for charts if no real data
  const weeklyData = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 500 },
    { name: 'Thu', value: 200 },
    { name: 'Fri', value: 600 },
    { name: 'Sat', value: 800 },
    { name: 'Sun', value: 700 },
  ];

  const distributionData = [
    { name: 'Running', value: 400 },
    { name: 'Walking', value: 300 },
    { name: 'Cycling', value: 300 },
    { name: 'Gym', value: 200 },
  ];

  const distributionColors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative overflow-hidden p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-br from-primary-600 to-blue-700 text-white shadow-2xl shadow-primary-500/20">
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">Hello, Athlete! 👋</h2>
          <p className="text-primary-100 mb-6 text-lg">You've burned {totalCalories} kcal this week. Keep pushing!</p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
              <Zap className="text-yellow-400" size={18} fill="currentColor" />
              <span className="font-bold">5 Day Streak!</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 -mr-20 -mt-20 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-400 opacity-10 -ml-10 -mb-10 rounded-full"></div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Workouts" 
          value={activities.length} 
          unit="sessions" 
          icon={<Activity size={24} className="text-primary-600" />} 
          color="bg-primary-50"
          trend="up"
          trendValue="12%"
        />
        <StatsCard 
          title="Calories Burned" 
          value={totalCalories} 
          unit="kcal" 
          icon={<Flame size={24} className="text-orange-500" />} 
          color="bg-orange-50"
          trend="up"
          trendValue="8%"
        />
        <StatsCard 
          title="Total Duration" 
          value={totalDuration} 
          unit="min" 
          icon={<Clock size={24} className="text-emerald-500" />} 
          color="bg-emerald-50"
          trend="down"
          trendValue="5%"
        />
        <StatsCard 
          title="Total Distance" 
          value={totalDistance} 
          unit="km" 
          icon={<MapPin size={24} className="text-blue-500" />} 
          color="bg-blue-50"
          trend="up"
          trendValue="15%"
        />
      </section>

      {/* Weekly Summary */}
      <WeeklySummary />

      {/* Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartWrapper 
            title="Weekly Activity (Calories)" 
            type="area" 
            data={weeklyData} 
          />
        </div>
        <div>
          <ChartWrapper 
            title="Activity Distribution" 
            type="pie" 
            data={distributionData} 
            colors={distributionColors}
          />
        </div>
      </section>

      {/* Recent Activity */}
      <section>
        <div className="flex justify-between items-center mb-6 px-1">
          <h3 className="text-2xl font-bold">Recent Activities</h3>
          <button className="text-primary-600 font-semibold hover:underline text-sm">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activities.slice(0, 4).map((activity) => (
            <ActivityCard key={activity._id} activity={activity} />
          ))}
          {activities.length === 0 && !loading && (
            <div className="col-span-full py-12 text-center bg-gray-50 dark:bg-gray-900 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-[2rem]">
              <p className="text-gray-500">No activities found. Start your journey today!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
