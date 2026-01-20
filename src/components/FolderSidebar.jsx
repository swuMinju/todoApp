import React from 'react';

const FolderSidebar = ({ folders, selectedFolder, onSelectFolder, onManageFolders, isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`folder-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>📁 폴더</h3>
          <button
            className="btn-manage-folders"
            onClick={onManageFolders}
            title="폴더 관리"
          >
            ⚙️
          </button>
        </div>

        <div className="folders-list">
          <button
            className={`folder-item ${selectedFolder === null ? 'active' : ''}`}
            onClick={() => {
              onSelectFolder(null);
              onClose();
            }}
          >
            <span className="folder-icon">📂</span>
            <span>전체</span>
          </button>

          {folders.map(folder => (
            <button
              key={folder.id}
              className={`folder-item ${selectedFolder === folder.id ? 'active' : ''}`}
              style={{
                borderLeft: `4px solid ${folder.color}`
              }}
              onClick={() => {
                onSelectFolder(folder.id);
                onClose();
              }}
            >
              <span
                className="folder-color-indicator"
                style={{ backgroundColor: folder.color }}
              />
              <span>{folder.name}</span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
};

export default FolderSidebar;
