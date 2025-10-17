import React from 'react';
import type { Task, TaskCategory } from '../../types/types';
import { TASK_CATEGORY_COLORS, TASK_CATEGORY_LABELS } from '../../types/types.js';

interface TaskItemProps {
  task: Task;
  onComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ 
  task, 
  onComplete, 
  onEdit, 
  onDelete
}) => {
  const categoryColor = TASK_CATEGORY_COLORS[task.category];
  const categoryLabel = TASK_CATEGORY_LABELS[task.category];
  const isCompleted = task.isCompletedToday;

  const handleComplete = () => {
    if (!isCompleted) {
      onComplete(task.id);
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-4 border-l-4 transition-all duration-200 ${
      isCompleted ? 'opacity-60 border-gray-400' : 'border-opacity-80'
    }`} style={{ borderLeftColor: categoryColor }}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-sm font-medium px-2 py-1 rounded-full text-white" 
                  style={{ backgroundColor: categoryColor }}>
              {categoryLabel}
            </span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {task.timeframe.toLowerCase()}
            </span>
            {task.isRepeatable && (
              <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                Repeatable
              </span>
            )}
          </div>
          
          <h3 className={`font-semibold text-gray-900 mb-1 ${
            isCompleted ? 'line-through' : ''
          }`}>
            {task.title}
          </h3>
          
          {task.description && (
            <p className={`text-sm text-gray-600 mb-2 ${
              isCompleted ? 'line-through' : ''
            }`}>
              {task.description}
            </p>
          )}
          
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <span>Completed: {task.completedCount} times</span>
            <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 ml-4">
          {!isCompleted && (
            <button
              onClick={handleComplete}
              className="px-3 py-1 bg-green-500 text-white text-sm rounded-md hover:bg-green-600 transition-colors"
            >
              Complete
            </button>
          )}
          
          <button
            onClick={() => onEdit(task)}
            className="px-3 py-1 bg-blue-500 text-white text-sm rounded-md hover:bg-blue-600 transition-colors"
          >
            Edit
          </button>
          
          <button
            onClick={() => onDelete(task.id)}
            className="px-3 py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;

