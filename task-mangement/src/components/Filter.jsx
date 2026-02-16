import { useDispatch, useSelector } from 'react-redux';
import {
  setStatusFilter,
  setPriorityFilter,
  setSearchQuery,
  resetFilters,
} from '../redux/slices/filterSlice';
import { getTaskStatistics } from '../redux/selectors/taskSelectors';
import './Filter.css';

const Filter = () => {
  const dispatch = useDispatch();
  const statistics = useSelector(getTaskStatistics);
  const statusFilter = useSelector((state) => state.filter.status);
  const priorityFilter = useSelector((state) => state.filter.priority);
  const searchQuery = useSelector((state) => state.filter.searchQuery);

  const handleStatusChange = (e) => {
    dispatch(setStatusFilter(e.target.value));
  };

  const handlePriorityChange = (e) => {
    dispatch(setPriorityFilter(e.target.value));
  };

  const handleSearchChange = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleResetFilters = () => {
    dispatch(resetFilters());
  };

  return (
    <div className="filter-container">
      <div className="filter-header">
        <h2>🔍 Filters & Search</h2>
        <button onClick={handleResetFilters} className="btn btn-reset">
          🔄 Reset Filters
        </button>
      </div>

      <div className="statistics-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-value">{statistics.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-value">{statistics.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <div className="stat-value">{statistics.pending}</div>
            <div className="stat-label">Pending</div>
          </div>
        </div>
        <div className="stat-card priority-stats">
          <div className="priority-breakdown">
            <span className="priority-item high">🔴 {statistics.high}</span>
            <span className="priority-item medium">🟡 {statistics.medium}</span>
            <span className="priority-item low">🟢 {statistics.low}</span>
          </div>
          <div className="stat-label">By Priority</div>
        </div>
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="search">Search Tasks</label>
          <input
            type="text"
            id="search"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search by title or description..."
            className="filter-input"
          />
        </div>

        <div className="filter-row">
          <div className="filter-group">
            <label htmlFor="statusFilter">Filter by Status</label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={handleStatusChange}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="pending">⏳ Pending</option>
              <option value="completed">✅ Completed</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="priorityFilter">Filter by Priority</label>
            <select
              id="priorityFilter"
              value={priorityFilter}
              onChange={handlePriorityChange}
              className="filter-select"
            >
              <option value="all">All Priorities</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;
