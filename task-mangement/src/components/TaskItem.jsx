import { useDispatch } from 'react-redux';
import {
  deleteTaskRequest,
  setEditingTask,
  toggleTaskComplete,
} from '../redux/slices/tasksSlice';
import './TaskItem.css';

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();

  const handleEdit = () => {
    dispatch(setEditingTask(task));
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTaskRequest(task.id));
    }
  };

  const handleToggleComplete = () => {
    dispatch(toggleTaskComplete(task.id));
  };

  const getPriorityClass = () => {
    switch (task.priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return '';
    }
  };

  const getPriorityIcon = () => {
    switch (task.priority) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}>
      <div className="task-header">
        <div className="task-checkbox">
          <input
            type="checkbox"
            checked={task.status === 'completed'}
            onChange={handleToggleComplete}
            className="checkbox"
          />
        </div>
        <div className="task-content">
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
        </div>
        <div className={`priority-badge ${getPriorityClass()}`}>
          {getPriorityIcon()} {task.priority}
        </div>
      </div>

      <div className="task-footer">
        <div className="task-meta">
          <span className="due-date">📅 {formatDate(task.dueDate)}</span>
          <span className="status-badge">
            {task.status === 'completed' ? '✅ Completed' : '⏳ Pending'}
          </span>
        </div>
        <div className="task-actions">
          <button onClick={handleEdit} className="btn-icon btn-edit" title="Edit">
            ✏️
          </button>
          <button onClick={handleDelete} className="btn-icon btn-delete" title="Delete">
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
