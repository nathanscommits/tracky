import React from 'react';
import type { TaskCategory, TaskTimeframe } from '../../types/types';
import { TASK_CATEGORY_LABELS, TASK_TIMEFRAME_LABELS } from '../../types/types.js';

interface TaskFiltersProps {
  selectedCategory?: TaskCategory | 'ALL';
  selectedTimeframe?: TaskTimeframe | 'ALL';
  onCategoryChange: (category: TaskCategory | 'ALL') => void;
  onTimeframeChange: (timeframe: TaskTimeframe | 'ALL') => void;
  title?: string;
}

const TaskFilters: React.FC<TaskFiltersProps> = ({
  selectedCategory = 'ALL',
  selectedTimeframe = 'ALL',
  onCategoryChange,
  onTimeframeChange,
  title = 'Filter Tasks',
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Category Filter */}
        <div>
          <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value as TaskCategory | 'ALL')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="ALL">All Categories</option>
            {Object.entries(TASK_CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        
        {/* Timeframe Filter */}
        <div>
          <label htmlFor="timeframe-filter" className="block text-sm font-medium text-gray-700 mb-2">
            Timeframe
          </label>
          <select
            id="timeframe-filter"
            value={selectedTimeframe}
            onChange={(e) => onTimeframeChange(e.target.value as TaskTimeframe | 'ALL')}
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
  );
};

export default TaskFilters;

