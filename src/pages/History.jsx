import { useState, useEffect } from 'react';
import API from '../api/axios';
import ActivityCard from '../components/ActivityCard';
import { Search, Filter, SortAsc, LayoutGrid, List, Loader2 } from 'lucide-react';

const History = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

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

  const filteredActivities = activities
    .filter((a) => {
      const matchesSearch = a.activityType.toLowerCase().includes(search.toLowerCase()) || 
                           (a.notes && a.notes.toLowerCase().includes(search.toLowerCase()));
      const matchesType = filterType === 'All' || a.activityType === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'calories') return b.caloriesBurned - a.caloriesBurned;
      return 0;
    });

  const activityTypes = ['All', 'Running', 'Walking', 'Cycling', 'Gym', 'Yoga', 'Swimming', 'Others'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-3xl font-bold">Activity History</h2>
        <div className="flex bg-white dark:bg-gray-900 p-1 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <button 
            onClick={() => setView('grid')}
            className={`p-2 rounded-xl transition-all ${view === 'grid' ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600' : 'text-gray-400'}`}
          >
            <LayoutGrid size={20} />
          </button>
          <button 
            onClick={() => setView('list')}
            className={`p-2 rounded-xl transition-all ${view === 'list' ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600' : 'text-gray-400'}`}
          >
            <List size={20} />
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search activities..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 outline-none shadow-sm transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="relative group">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
          <select 
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 outline-none shadow-sm appearance-none transition-all"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            {activityTypes.map(type => <option key={type} value={type}>{type} Type</option>)}
          </select>
        </div>

        <div className="relative group">
          <SortAsc className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={20} />
          <select 
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 outline-none shadow-sm appearance-none transition-all"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="calories">Highest Calories</option>
          </select>
        </div>
      </div>

      {/* Activities Grid/List */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-primary-600" size={40} />
        </div>
      ) : (
        <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-4'}>
          {filteredActivities.map((activity) => (
            <ActivityCard key={activity._id} activity={activity} />
          ))}
          
          {filteredActivities.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white dark:bg-gray-900 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[2.5rem]">
              <p className="text-gray-500 text-lg">No activities match your filters.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default History;
