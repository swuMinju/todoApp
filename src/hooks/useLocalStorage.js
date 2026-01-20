import { useState, useEffect } from 'react';

// 로컬 스토리지를 사용한 상태 관리
export const useLocalStorage = (key, initialValue) => {
  // 초기값 설정
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
      return initialValue;
    }
  });

  // 값이 변경될 때마다 로컬 스토리지에 저장
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  };

  return [storedValue, setValue];
};
