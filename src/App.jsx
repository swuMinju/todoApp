import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import CategoryTabs from './components/CategoryTabs';
import FolderSidebar from './components/FolderSidebar';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import FolderManager from './components/FolderManager';
import { useTodos } from './hooks/useTodos';
import { CATEGORIES } from './utils/constants';
import { getTodoCategory } from './utils/dateUtils';

function App() {
  const { todos, folders, addTodo, updateTodo, deleteTodo, toggleTodo, addFolder, deleteFolder } = useTodos();
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES.TODAY);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [showFolderManager, setShowFolderManager] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  console.log('App mounted/updated:', { todosCount: todos.length, foldersCount: folders.length, todos, folders });

  // 필터링된 할일 목록
  const getFilteredTodos = () => {
    let filtered = todos;
    console.log('Total todos:', todos.length, todos);

    // 폴더 필터
    if (selectedFolder) {
      filtered = filtered.filter(todo => todo.folderId === selectedFolder);
      console.log('After folder filter:', filtered.length);
    }

    // 카테고리 필터
    if (selectedCategory === CATEGORIES.TODAY) {
      filtered = filtered.filter(todo => getTodoCategory(todo.dueDate) === CATEGORIES.TODAY);
      console.log('After TODAY filter:', filtered.length, 'category:', CATEGORIES.TODAY);
    } else if (selectedCategory === CATEGORIES.THIS_WEEK) {
      filtered = filtered.filter(todo => getTodoCategory(todo.dueDate) === CATEGORIES.THIS_WEEK);
      console.log('After THIS_WEEK filter:', filtered.length);
    } else if (selectedCategory === CATEGORIES.LATER) {
      filtered = filtered.filter(todo => getTodoCategory(todo.dueDate) === CATEGORIES.LATER);
      console.log('After LATER filter:', filtered.length);
    }

    return filtered.sort((a, b) => {
      // 완료하지 않은 항목을 먼저 표시
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      // 같은 날짜라면 시간순으로 정렬
      if (a.dueDate === b.dueDate) {
        return (a.dueTime || '').localeCompare(b.dueTime || '');
      }
      // 날짜순으로 정렬
      return (a.dueDate || '').localeCompare(b.dueDate || '');
    });
  };

  const handleAddTodo = (formData) => {
    console.log('handleAddTodo called with:', formData);
    if (editingTodo) {
      console.log('Updating todo:', editingTodo.id);
      updateTodo(editingTodo.id, formData);
      setEditingTodo(null);
    } else {
      console.log('Adding new todo');
      const result = addTodo(formData.title, formData.note, formData.dueDate, formData.dueTime, formData.folderId);
      console.log('Added todo:', result);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <button 
          className="menu-toggle" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
        <h1>📝 To-Do Manager</h1>
        <div className="header-space"></div>
      </header>

      <div className="app-container">
        <FolderSidebar
          folders={folders}
          selectedFolder={selectedFolder}
          onSelectFolder={setSelectedFolder}
          onManageFolders={() => setShowFolderManager(true)}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="main-content">
          <Dashboard todos={todos} />

          <CategoryTabs
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <div className="content-section">
            <TodoForm
              onSubmit={handleAddTodo}
              folders={folders}
              editingTodo={editingTodo}
              onCancelEdit={() => setEditingTodo(null)}
            />

            <TodoList
              todos={getFilteredTodos()}
              folders={folders}
              onEdit={setEditingTodo}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
            />
          </div>
        </main>
      </div>

      {showFolderManager && (
        <FolderManager
          folders={folders}
          onAddFolder={addFolder}
          onDeleteFolder={deleteFolder}
          onClose={() => setShowFolderManager(false)}
        />
      )}
    </div>
  );
}

export default App;
