import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  loading: false,
  error: null,
  editingTask: null,
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Action creators
    addTaskRequest: (state, action) => {
      state.loading = true;
    },
    addTaskSuccess: (state, action) => {
      state.tasks.push(action.payload);
      state.loading = false;
      state.error = null;
    },
    addTaskFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    editTaskRequest: (state, action) => {
      state.loading = true;
    },
    editTaskSuccess: (state, action) => {
      const { taskId, updates } = action.payload;
      const index = state.tasks.findIndex(task => task.id === taskId);
      if (index !== -1) {
        state.tasks[index] = { ...state.tasks[index], ...updates };
      }
      state.loading = false;
      state.editingTask = null;
      state.error = null;
    },
    editTaskFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    deleteTaskRequest: (state, action) => {
      state.loading = true;
    },
    deleteTaskSuccess: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
      state.loading = false;
      state.error = null;
    },
    deleteTaskFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    setEditingTask: (state, action) => {
      state.editingTask = action.payload;
    },
    
    clearEditingTask: (state) => {
      state.editingTask = null;
    },
    
    toggleTaskComplete: (state, action) => {
      const task = state.tasks.find(task => task.id === action.payload);
      if (task) {
        task.status = task.status === 'completed' ? 'pending' : 'completed';
      }
    },
  },
});

export const {
  addTaskRequest,
  addTaskSuccess,
  addTaskFailure,
  editTaskRequest,
  editTaskSuccess,
  editTaskFailure,
  deleteTaskRequest,
  deleteTaskSuccess,
  deleteTaskFailure,
  setEditingTask,
  clearEditingTask,
  toggleTaskComplete,
} = tasksSlice.actions;

export default tasksSlice.reducer;
