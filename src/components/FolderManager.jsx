import React, { useState } from 'react';
import { FOLDER_COLORS } from '../utils/constants';

const FolderManager = ({ folders, onAddFolder, onDeleteFolder, onClose }) => {
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedColor, setSelectedColor] = useState(Object.values(FOLDER_COLORS)[0]);

  const handleAddFolder = () => {
    if (newFolderName.trim()) {
      onAddFolder(newFolderName.trim(), selectedColor);
      setNewFolderName('');
      setSelectedColor(Object.values(FOLDER_COLORS)[0]);
    }
  };

  const canDeleteFolder = (folderId) => {
    // 기본 폴더는 삭제 불가
    return !['work', 'personal', 'study'].includes(folderId);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📁 폴더 관리</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="folder-add-section">
            <h3>새 폴더 추가</h3>
            <div className="folder-input-group">
              <input
                type="text"
                placeholder="폴더 이름"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddFolder()}
              />
              <div className="color-picker">
                {Object.entries(FOLDER_COLORS).map(([key, color]) => (
                  <button
                    key={key}
                    className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                    title={key}
                  />
                ))}
              </div>
              <button className="btn-add" onClick={handleAddFolder}>
                추가
              </button>
            </div>
          </div>

          <div className="folder-list-section">
            <h3>폴더 목록</h3>
            <div className="folder-list">
              {folders.map(folder => (
                <div key={folder.id} className="folder-item">
                  <div
                    className="folder-color-badge"
                    style={{ backgroundColor: folder.color }}
                  />
                  <span className="folder-name">{folder.name}</span>
                  {canDeleteFolder(folder.id) && (
                    <button
                      className="btn-delete-small"
                      onClick={() => onDeleteFolder(folder.id)}
                    >
                      삭제
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FolderManager;
