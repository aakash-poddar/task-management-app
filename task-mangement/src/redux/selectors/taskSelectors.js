import { createSelector } from 'reselect';

// Input selectors
const selectTasks = (state) => state.tasks.tasks;
const selectStatusFilter = (state) => state.filter.status;
const selectPriorityFilter = (state) => state.filter.priority;
const selectSearchQuery = (state) => state.filter.searchQuery;

// Memoized selector for visible tasks
export const getVisibleTasks = createSelector(
  [selectTasks, selectStatusFilter, selectPriorityFilter, selectSearchQuery],
  (tasks, statusFilter, priorityFilter, searchQuery) => {
    return tasks.filter((task) => {
      // Filter by status
      const statusMatch =
        statusFilter === 'all' || task.status === statusFilter;

      // Filter by priority
      const priorityMatch =
        priorityFilter === 'all' || task.priority === priorityFilter;

      // Filter by search query
      const searchMatch =
        searchQuery === '' ||
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());

      return statusMatch && priorityMatch && searchMatch;
    });
  }
);

// Selector for task statistics
export const getTaskStatistics = createSelector([selectTasks], (tasks) => {
  return {
    total: tasks.length,
    completed: tasks.filter((task) => task.status === 'completed').length,
    pending: tasks.filter((task) => task.status === 'pending').length,
    high: tasks.filter((task) => task.priority === 'high').length,
    medium: tasks.filter((task) => task.priority === 'medium').length,
    low: tasks.filter((task) => task.priority === 'low').length,
  };
});

// Selector for loading state
export const selectLoading = (state) => state.tasks.loading;

// Selector for error state
export const selectError = (state) => state.tasks.error;

// Selector for editing task
export const selectEditingTask = (state) => state.tasks.editingTask;
