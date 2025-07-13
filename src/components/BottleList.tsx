import React from 'react';
import type { EmotionalBottle } from '../types';
import BottleItem from './BottleItem';
import './BottleList.css';

interface BottleListProps {
  bottles: EmotionalBottle[];
  onLight: (bottleId: string) => void;
}

const BottleList: React.FC<BottleListProps> = ({ bottles, onLight }) => {
  if (bottles.length === 0) {
    return (
      <div className="bottle-list-empty">
        <div className="empty-ocean">
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
        </div>
        <h3>海洋还很安静</h3>
        <p>成为第一个投递漂流瓶的人吧</p>
      </div>
    );
  }

  return (
    <div className="bottle-list">
      <div className="bottle-list-header">
        <h2>情绪的海洋</h2>
        <p>每一个漂流瓶都承载着一份真挚的情感</p>
      </div>
      
      <div className="bottles-container">
        {bottles.map((bottle) => (
          <BottleItem 
            key={bottle.id} 
            bottle={bottle} 
            onLight={onLight}
          />
        ))}
      </div>
    </div>
  );
};

export default BottleList;
