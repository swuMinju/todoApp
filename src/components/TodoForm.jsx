import React, { useState, useEffect } from 'react';
import { getTodayDate, getTomorrowDate } from '../utils/dateUtils';

const TodoForm = ({ onSubmit, folders, editingTodo, onCancelEdit }) => {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [dueDate, setDueDate] = useState(getTodayDate());
  const [dueTime, setDueTime] = useState('');
  const [folderId, setFolderId] = useState('work');

  console.log('TodoForm rendered, folders:', folders);

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title || '');
      setNote(editingTodo.note || '');
      setDueDate(editingTodo.dueDate || getTodayDate());
      setDueTime(editingTodo.dueTime || '');
      setFolderId(editingTodo.folderId || 'work');
    } else {
      // 편집 완료 시 폼 초기화
      setTitle('');
      setNote('');
      setDueDate(getTodayDate());
      setDueTime('');
      setFolderId('work');
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('제목을 입력해주세요.');
      return;
    }

    onSubmit({
      title: title.trim(),
      note: note.trim(),
      dueDate,
      dueTime,
      folderId
    });

    // 폼 초기화
    setTitle('');
    setNote('');
    setDueDate(getTodayDate());
    setDueTime('');
    setFolderId('work');
  };

  const handleCancel = () => {
    setTitle('');
    setNote('');
    setDueDate(getTodayDate());
    setDueTime('');
    setFolderId('work');
    onCancelEdit();
  };

  return (
    <div className="todo-form-container">
      <form className="todo-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            className="input-title"
            placeholder="할일 제목"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <textarea
            className="input-note"
            placeholder="메모 (선택)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows="2"
          />
        </div>

        <div className="form-row form-row-flex">
          <div className="form-group">
            <label>📅 날짜</label>
            <input
              type="date"
              className="input-date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>🕐 시간</label>
            <input
              type="time"
              className="input-time"
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>📁 폴더</label>
            <select
              className="input-folder"
              value={folderId}
              onChange={(e) => setFolderId(e.target.value)}
            >
              {folders.map(folder => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            {editingTodo ? '수정' : '추가'}
          </button>
          {editingTodo && (
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              취소
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
