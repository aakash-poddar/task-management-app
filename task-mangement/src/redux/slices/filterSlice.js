import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  status: 'all', // 'all', 'pending', 'completed'
  priority: 'all', // 'all', 'low', 'medium', 'high'
  searchQuery: '',
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.status = action.payload;
    },
    setPriorityFilter: (state, action) => {
      state.priority = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    resetFilters: (state) => {
      state.status = 'all';
      state.priority = 'all';
      state.searchQuery = '';
    },
  },
});

export const {
  setStatusFilter,
  setPriorityFilter,
  setSearchQuery,
  resetFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
