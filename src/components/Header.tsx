import React from 'react';
import './Header.css';

interface HeaderProps {
  onCreateClick: () => void;
  isCreating: boolean;
}

const Header: React.FC<HeaderProps> = ({ onCreateClick, isCreating }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="app-title">呢喃</h1>
        <p className="app-subtitle">在这片温柔的海洋里，每一份情绪都值得被看见</p>
        <button 
          className={`create-button ${isCreating ? 'active' : ''}`}
          onClick={onCreateClick}
        >
          {isCreating ? '取消' : '投递漂流瓶'}
        </button>
      </div>
    </header>
  );
};

export default Header;
