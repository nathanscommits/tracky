import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import type { 
  TaskLibrary as TaskLibraryType, 
  TaskCategory, 
  TaskTimeframe
} from '../types/types';
import { TASK_CATEGORY_LABELS, TASK_TIMEFRAME_LABELS } from '../types/types.js';
import { taskLibraryApi } from '../services/api';

const TaskLibrary: React.FC = () => {
  const { user, logout } = useAuth();
  const [libraryTasks, setLibraryTasks] = useState<TaskLibraryType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'ALL'>('ALL');
  const [selectedTimeframe, setSelectedTimeframe] = useState<TaskTimeframe | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<TaskLibraryType[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    loadTaskLibrary();
  }, []);

  const loadTaskLibrary = async () => {
    try {
      setLoading(true);
      const response = await taskLibraryApi.getTaskLibrary();
      setLibraryTasks(response.tasks);
    } catch (error) {
      console.error('Error loading task library:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    try {
      setIsSearching(true);
      const response = await taskLibraryApi.searchTaskLibrary(searchQuery);
      setSearchResults(response.tasks);
    } catch (error) {
      console.error('Error searching library:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleCreateTask = async (libraryTaskId: string) => {
    try {
      await taskLibraryApi.createTaskFromLibrary(libraryTaskId);
      alert('Task created from library successfully!');
    } catch (error) {
      console.error('Error creating task from library:', error);
      alert('Error creating task from library');
    }
  };

  const handleDeleteFromLibrary = async (libraryTaskId: string) => {
    if (!confirm('Are you sure you want to remove this task from your library?')) return;
    
    try {
      await taskLibraryApi.deleteFromLibrary(libraryTaskId);
      setLibraryTasks(libraryTasks.filter(task => task.id !== libraryTaskId));
      setSearchResults(searchResults.filter(task => task.id !== libraryTaskId));
    } catch (error) {
      console.error('Error deleting from library:', error);
    }
  };

  const filteredTasks = (searchQuery ? searchResults : libraryTasks).filter(task => {
    const categoryMatch = selectedCategory === 'ALL' || task.category === selectedCategory;
    const timeframeMatch = selectedTimeframe === 'ALL' || task.timeframe === selectedTimeframe;
    return categoryMatch && timeframeMatch;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link to="/dashboard" className="text-primary-600 hover:text-primary-700">
                ← Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Task Library</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">{user?.email}</span>
              <button
                onClick={logout}
                className="text-gray-500 hover:text-gray-700 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Search Library</h3>
          <div className="flex space-x-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks by title or description..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              onClick={handleSearch}
              disabled={isSearching}
              className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </button>
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                  setIsSearching(false);
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Library</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as TaskCategory | 'ALL')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="ALL">All Categories</option>
                {Object.entries(TASK_CATEGORY_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="timeframe-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Timeframe
              </label>
              <select
                id="timeframe-filter"
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value as TaskTimeframe | 'ALL')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="ALL">All Timeframes</option>
                {Object.entries(TASK_TIMEFRAME_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {searchQuery ? `Search Results (${filteredTasks.length})` : `Task Library (${filteredTasks.length})`}
          </h3>
          
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📚</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
              <p className="text-gray-500">
                {searchQuery 
                  ? 'Try adjusting your search terms or filters'
                  : 'Complete some tasks to build your library!'
                }
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTasks.map((task) => (
                <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium px-2 py-1 rounded-full text-white bg-primary-600">
                        {TASK_CATEGORY_LABELS[task.category]}
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {TASK_TIMEFRAME_LABELS[task.timeframe]}
                      </span>
                    </div>
                  </div>
                  
                  <h4 className="font-semibold text-gray-900 mb-2">{task.title}</h4>
                  
                  {task.description && (
                    <p className="text-sm text-gray-600 mb-4">{task.description}</p>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      Added {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleCreateTask(task.id)}
                        className="px-3 py-1 bg-green-500 text-white text-sm rounded-md hover:bg-green-600 transition-colors"
                      >
                        Add to Tasks
                      </button>
                      <button
                        onClick={() => handleDeleteFromLibrary(task.id)}
                        className="px-3 py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskLibrary;

