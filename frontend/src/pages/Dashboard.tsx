import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import type { 
  Task, 
  Tracky, 
  TrackyEmotion, 
  TaskCategory, 
  TaskTimeframe,
  CreateTaskForm 
} from '../types/types';
import { trackyApi, tasksApi } from '../services/api';
import TrackyDisplay from '../components/Tracky/TrackyDisplay';
import StatsBar from '../components/Tracky/StatsBar';
import TaskList from '../components/Tasks/TaskList';
import TaskFilters from '../components/Tasks/TaskFilters';
import AddTaskModal from '../components/Tasks/AddTaskModal';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [tracky, setTracky] = useState<Tracky | null>(null);
  const [trackyEmotion, setTrackyEmotion] = useState<TrackyEmotion>('idle');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'ALL'>('ALL');
  const [selectedTimeframe, setSelectedTimeframe] = useState<TaskTimeframe | 'ALL'>('ALL');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [trackyResponse, emotionResponse, tasksResponse] = await Promise.all([
        trackyApi.getTracky(),
        trackyApi.getTrackyEmotion(),
        tasksApi.getTasks(),
      ]);

      setTracky(trackyResponse.tracky);
      setTrackyEmotion(emotionResponse.emotion);
      setTasks(tasksResponse.tasks);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteTask = async (taskId: string) => {
    try {
      const response = await tasksApi.completeTask(taskId);
      
      // Update local state with the updated task data from the response
      setTasks(tasks.map(task => 
        task.id === taskId 
          ? response.task
          : task
      ));
      
      setTracky(response.tracky);
      
      // Show celebration effect (simple for now)
      if (response.tracky.exp > tracky?.exp) {
        // Could add confetti here
        console.log('🎉 Task completed! Tracky gained EXP!');
      }
      
      // Reload emotion after a delay
      setTimeout(async () => {
        try {
          const emotionResponse = await trackyApi.getTrackyEmotion();
          setTrackyEmotion(emotionResponse.emotion);
        } catch (error) {
          console.error('Error updating Tracky emotion:', error);
        }
      }, 1000);
      
    } catch (error) {
      console.error('Error completing task:', error);
    }
  };

  const handleAddTask = async (taskData: CreateTaskForm) => {
    try {
      const response = await tasksApi.createTask(taskData);
      setTasks([response.task, ...tasks]);
      setShowAddModal(false);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const handleEditTask = async (taskData: CreateTaskForm) => {
    if (!editingTask) return;
    
    try {
      const response = await tasksApi.updateTask(editingTask.id, taskData);
      setTasks(tasks.map(task => 
        task.id === editingTask.id ? response.task : task
      ));
      setEditingTask(null);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await tasksApi.deleteTask(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const filteredTasks = tasks.filter(task => {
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
              <h1 className="text-2xl font-bold text-gray-900">Tracky Dashboard</h1>
              <span className="text-sm text-gray-500">Welcome, {user?.email}</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/library"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Task Library
              </Link>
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
        {/* Tracky Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {tracky && (
            <>
              <TrackyDisplay tracky={tracky} emotion={trackyEmotion} />
              <StatsBar stats={tracky.stats} />
            </>
          )}
        </div>

        {/* Tasks Section */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">Your Tasks</h2>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors"
            >
              Add Task
            </button>
          </div>

          <TaskFilters
            selectedCategory={selectedCategory}
            selectedTimeframe={selectedTimeframe}
            onCategoryChange={setSelectedCategory}
            onTimeframeChange={setSelectedTimeframe}
          />

          <div className="bg-white rounded-lg shadow-lg p-6">
            <TaskList
              tasks={filteredTasks}
              onCompleteTask={handleCompleteTask}
              onEditTask={setEditingTask}
              onDeleteTask={handleDeleteTask}
              emptyMessage="No tasks match your current filters. Try adjusting your filters or add a new task!"
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddTaskModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddTask}
      />
      
      <AddTaskModal
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        onSubmit={handleEditTask}
        editingTask={editingTask}
      />
    </div>
  );
};

export default Dashboard;

