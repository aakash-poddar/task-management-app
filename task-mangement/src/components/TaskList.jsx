import { useSelector } from 'react-redux';
import TaskItem from './TaskItem';
import { getVisibleTasks, selectLoading } from '../redux/selectors/taskSelectors';
import './TaskList.css';

const TaskList = () => {
  const visibleTasks = useSelector(getVisibleTasks);
  const loading = useSelector(selectLoading);

  if (loading) {
    return (
      <div className="task-list-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (visibleTasks.length === 0) {
    return (
      <div className="task-list-container">
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No tasks found</h3>
          <p>Create your first task to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <div className="task-list">
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
