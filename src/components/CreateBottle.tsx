import React, { useState } from 'react';
import './CreateBottle.css';

interface CreateBottleProps {
  onSubmit: (content: string) => void;
  onCancel: () => void;
}

const CreateBottle: React.FC<CreateBottleProps> = ({ onSubmit, onCancel }) => {
  const [content, setContent] = useState('');
  const maxLength = 500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content.trim());
      setContent('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <div className="create-bottle-overlay" onClick={onCancel}>
      <div className="create-bottle-container" onClick={(e) => e.stopPropagation()}>
        <div className="create-bottle-header">
          <h3>投递你的情绪漂流瓶</h3>
          <p>在这里，你可以安全地表达内心最真实的声音</p>
        </div>
        
        <form onSubmit={handleSubmit} className="create-bottle-form">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="写下你想说却不敢说的话，分享你的暗恋、心酸、困惑或任何复杂的情绪..."
            className="content-textarea"
            maxLength={maxLength}
            autoFocus
          />
          
          <div className="form-footer">
            <div className="char-count">
              {content.length}/{maxLength}
            </div>
            <div className="form-buttons">
              <button type="button" onClick={onCancel} className="cancel-button">
                取消
              </button>
              <button 
                type="submit" 
                className="submit-button"
                disabled={!content.trim()}
              >
                投递到海洋
              </button>
            </div>
          </div>
        </form>
        
        <div className="privacy-notice">
          <p>🔒 你的身份将永久匿名，没有人能知道这是你写的</p>
        </div>
      </div>
    </div>
  );
};

export default CreateBottle;
