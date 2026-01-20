import React from 'react';
import { formatDateTime, isUrgent } from '../utils/dateUtils';

const TodoItem = ({ todo, folder, onEdit, onDelete, onToggle }) => {
  const isUrgentTodo = isUrgent(todo.dueDate, todo.dueTime);

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isUrgentTodo ? 'urgent' : ''}`}>
      <div className="todo-item-content">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <div className="todo-info">
          <div className="todo-header">
            <h3 className="todo-title">{todo.title}</h3>
            {folder && (
              <span
                className="todo-folder-badge"
                style={{ backgroundColor: folder.color }}
              >
                {folder.name}
              </span>
            )}
          </div>

          {todo.note && <p className="todo-note">{todo.note}</p>}

          {todo.dueDate && (
            <p className="todo-date">
              {isUrgentTodo && <span className="urgent-indicator">⏰ </span>}
              {formatDateTime(todo.dueDate, todo.dueTime)}
            </p>
          )}
        </div>
      </div>

      <div className="todo-actions">
        <button
          className="btn-edit"
          onClick={() => onEdit(todo)}
          title="수정"
        >
          ✏️
        </button>
        <button
          className="btn-delete"
          onClick={() => {
            if (confirm('이 할일을 삭제하시겠습니까?')) {
              onDelete(todo.id);
            }
          }}
          title="삭제"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
