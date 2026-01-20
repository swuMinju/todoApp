import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { DEFAULT_FOLDERS } from '../utils/constants';

// 할일 상태 및 CRUD 작업 관리
export const useTodos = () => {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [folders, setFolders] = useLocalStorage('folders', DEFAULT_FOLDERS);

  // 새로운 할일 추가
  const addTodo = useCallback((title, note = '', dueDate = '', dueTime = '', folderId = 'work') => {
    const newTodo = {
      id: Date.now().toString(),
      title,
      note,
      dueDate,
      dueTime,
      folderId,
      completed: false,
      createdAt: new Date().getTime()
    };
    setTodos(prev => [newTodo, ...prev]);
    return newTodo;
  }, [setTodos]);

  // 할일 수정
  const updateTodo = useCallback((id, updates) => {
    setTodos(prev =>
      prev.map(todo => (todo.id === id ? { ...todo, ...updates } : todo))
    );
  }, [setTodos]);

  // 할일 삭제
  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, [setTodos]);

  // 할일 완료 토글
  const toggleTodo = useCallback((id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, [setTodos]);

  // 폴더 추가
  const addFolder = useCallback((name, color) => {
    const newFolder = {
      id: Date.now().toString(),
      name,
      color
    };
    setFolders(prev => [...prev, newFolder]);
    return newFolder;
  }, [setFolders]);

  // 폴더 삭제
  const deleteFolder = useCallback((folderId) => {
    setFolders(prev => prev.filter(folder => folder.id !== folderId));
    // 삭제된 폴더의 할일들을 기본 폴더로 변경
    setTodos(prev =>
      prev.map(todo =>
        todo.folderId === folderId ? { ...todo, folderId: 'work' } : todo
      )
    );
  }, [setFolders, setTodos]);

  // 폴더 정보 조회
  const getFolderById = useCallback((folderId) => {
    return folders.find(folder => folder.id === folderId);
  }, [folders]);

  return {
    todos,
    setTodos,
    folders,
    setFolders,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    addFolder,
    deleteFolder,
    getFolderById
  };
};
