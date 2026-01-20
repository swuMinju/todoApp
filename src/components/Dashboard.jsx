import React from 'react';
import { getTodayDate, formatDateTime, isUrgent } from '../utils/dateUtils';

const Dashboard = ({ todos }) => {
  const today = getTodayDate();
  const todayTodos = todos.filter(
    todo => todo.dueDate === today && !todo.completed
  );
  const urgentTodos = todayTodos.filter(
    todo => isUrgent(todo.dueDate, todo.dueTime)
  );

  const completedToday = todos.filter(
    todo => todo.dueDate === today && todo.completed
  ).length;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>📅 오늘의 일정</h2>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-label">오늘 할일</span>
          <span className="stat-number">{todayTodos.length}</span>
        </div>
        <div className="stat-card urgent">
          <span className="stat-label">긴급</span>
          <span className="stat-number">{urgentTodos.length}</span>
        </div>
        <div className="stat-card completed">
          <span className="stat-label">완료</span>
          <span className="stat-number">{completedToday}</span>
        </div>
      </div>

      {urgentTodos.length > 0 && (
        <div className="urgent-section">
          <h3>⏰ 곧 시작할 일</h3>
          <div className="urgent-list">
            {urgentTodos.slice(0, 3).map(todo => (
              <div key={todo.id} className="urgent-item">
                <span className="urgent-time">{todo.dueTime}</span>
                <span className="urgent-title">{todo.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
