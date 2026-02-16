import { Provider } from 'react-redux';
import store from './redux/store';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filter from './components/Filter';
import './App.css';

const App = () => {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1 className="app-title">
              <span className="title-icon">📋</span>
              Task Management Pro
            </h1>
            <p className="app-subtitle">
              Organize your tasks efficiently with React & Redux
            </p>
          </div>
        </header>

        <main className="app-main">
          <div className="container">
            <div className="layout">
              <div className="left-column">
                <TaskForm />
                <Filter />
              </div>
              <div className="right-column">
                <TaskList />
              </div>
            </div>
          </div>
        </main>

        <footer className="app-footer">
          <p>
            Built with ❤️ using React, Redux Toolkit, Redux Saga & Reselect
          </p>
        </footer>
      </div>
    </Provider>
  );
};

export default App;