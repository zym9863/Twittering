import React, { useState } from 'react';
import type { EmotionalBottle } from '../types';
import { formatTime } from '../utils/storage';
import './BottleItem.css';

interface BottleItemProps {
  bottle: EmotionalBottle;
  onLight: (bottleId: string) => void;
}

const BottleItem: React.FC<BottleItemProps> = ({ bottle, onLight }) => {
  const [isLighting, setIsLighting] = useState(false);

  const handleLight = () => {
    if (bottle.hasUserLighted || isLighting) return;
    
    setIsLighting(true);
    onLight(bottle.id);
    
    // 添加动画延迟
    setTimeout(() => {
      setIsLighting(false);
    }, 600);
  };

  return (
    <div className="bottle-item">
      <div className="bottle-content">
        <p>{bottle.content}</p>
      </div>
      
      <div className="bottle-footer">
        <div className="bottle-time">
          {formatTime(bottle.timestamp)}
        </div>
        
        <div className="bottle-actions">
          <button 
            className={`light-button ${bottle.hasUserLighted ? 'lighted' : ''} ${isLighting ? 'lighting' : ''}`}
            onClick={handleLight}
            disabled={bottle.hasUserLighted || isLighting}
            title={bottle.hasUserLighted ? '你已经为这个漂流瓶借过光了' : '为这个漂流瓶借光'}
          >
            <span className="light-icon">✨</span>
            <span className="light-count">{bottle.lightCount}</span>
            {isLighting && <div className="light-animation"></div>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottleItem;
