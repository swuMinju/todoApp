import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, folders, onEdit, onDelete, onToggle }) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-icon">✨</p>
        <p className="empty-text">할일이 없습니다!</p>
        <p className="empty-subtext">새로운 할일을 추가해보세요.</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          folder={folders.find(f => f.id === todo.folderId)}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
};

export default TodoList;
