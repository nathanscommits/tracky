import axios from 'axios';
import type { 
  AuthResponse, 
  TasksResponse, 
  TaskResponse, 
  TrackyResponse, 
  TaskLibraryResponse,
  LoginForm,
  RegisterForm,
  CreateTaskForm,
  Task,
  TaskLibrary,
  Tracky
} from '../types/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: async (credentials: LoginForm): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  register: async (userData: RegisterForm): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const response = await api.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
    return response.data;
  },
};

// Tracky API
export const trackyApi = {
  getTracky: async (): Promise<TrackyResponse> => {
    const response = await api.get('/tracky');
    return response.data;
  },

  getTrackyMood: async () => {
    const response = await api.get('/tracky/mood');
    return response.data;
  },

  getTrackyEmotion: async () => {
    const response = await api.get('/tracky/emotion');
    return response.data;
  },
};

// Tasks API
export const tasksApi = {
  getTasks: async (filters?: { category?: string; timeframe?: string }): Promise<TasksResponse> => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.timeframe) params.append('timeframe', filters.timeframe);
    
    const response = await api.get(`/tasks?${params.toString()}`);
    return response.data;
  },

  getTasksByTimeframe: async (timeframe: string): Promise<TasksResponse> => {
    const response = await api.get(`/tasks/timeframe/${timeframe}`);
    return response.data;
  },

  getTasksByCategory: async (category: string): Promise<TasksResponse> => {
    const response = await api.get(`/tasks/category/${category}`);
    return response.data;
  },

  getTask: async (id: string): Promise<TaskResponse> => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  createTask: async (taskData: CreateTaskForm): Promise<TaskResponse> => {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },

  updateTask: async (id: string, taskData: Partial<CreateTaskForm>): Promise<TaskResponse> => {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  },

  deleteTask: async (id: string) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  completeTask: async (id: string): Promise<{ task: Task; tracky: Tracky; shouldAddToLibrary: boolean }> => {
    const response = await api.post(`/tasks/${id}/complete`);
    return response.data;
  },
};

// Task Library API
export const taskLibraryApi = {
  getTaskLibrary: async (): Promise<TaskLibraryResponse> => {
    const response = await api.get('/task-library');
    return response.data;
  },

  getTaskLibraryByCategory: async (category: string): Promise<TaskLibraryResponse> => {
    const response = await api.get(`/task-library/category/${category}`);
    return response.data;
  },

  getTaskLibraryByTimeframe: async (timeframe: string): Promise<TaskLibraryResponse> => {
    const response = await api.get(`/task-library/timeframe/${timeframe}`);
    return response.data;
  },

  searchTaskLibrary: async (query: string): Promise<TaskLibraryResponse> => {
    const response = await api.get(`/task-library/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },

  addToLibrary: async (taskData: Omit<CreateTaskForm, 'isRepeatable'>) => {
    const response = await api.post('/task-library', taskData);
    return response.data;
  },

  createTaskFromLibrary: async (id: string) => {
    const response = await api.post(`/task-library/${id}/create-task`);
    return response.data;
  },

  deleteFromLibrary: async (id: string) => {
    const response = await api.delete(`/task-library/${id}`);
    return response.data;
  },
};

export default api;

