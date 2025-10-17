import React from 'react';
import type { TrackyStats } from '../../types/types';

interface StatsBarProps {
  stats: TrackyStats;
}

const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  const statConfig = [
    { key: 'hygiene', label: 'Hygiene', color: 'bg-blue-500', icon: '🧼' },
    { key: 'health', label: 'Health', color: 'bg-green-500', icon: '💚' },
    { key: 'social', label: 'Social', color: 'bg-yellow-500', icon: '👥' },
    { key: 'environment', label: 'Environment', color: 'bg-purple-500', icon: '🏠' },
    { key: 'entertainment', label: 'Entertainment', color: 'bg-red-500', icon: '🎮' },
  ] as const;

  const getStatColor = (value: number) => {
    if (value >= 70) return 'bg-green-500';
    if (value >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatTextColor = (value: number) => {
    if (value >= 70) return 'text-green-700';
    if (value >= 40) return 'text-yellow-700';
    return 'text-red-700';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Tracky's Stats</h3>
      
      <div className="space-y-4">
        {statConfig.map(({ key, label, icon }) => {
          const value = stats[key];
          const colorClass = getStatColor(value);
          const textColorClass = getStatTextColor(value);
          
          return (
            <div key={key} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{icon}</span>
                  <span className="text-sm font-medium text-gray-700">{label}</span>
                </div>
                <span className={`text-sm font-semibold ${textColorClass}`}>
                  {value}/100
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`${colorClass} h-2 rounded-full transition-all duration-500 ease-out`}
                  style={{ width: `${value}%` }}
                ></div>
              </div>
              
              {value < 30 && (
                <p className="text-xs text-red-600 font-medium">
                  ⚠️ {label} is low! Complete {label.toLowerCase()} tasks to help.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatsBar;

