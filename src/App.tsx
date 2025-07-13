import { useState, useEffect } from 'react';
import type { EmotionalBottle } from './types';
import {
  saveBottlesToStorage,
  loadBottlesFromStorage,
  saveUserLights,
  loadUserLights,
  generateId
} from './utils/storage';
import Header from './components/Header';
import BottleList from './components/BottleList';
import CreateBottle from './components/CreateBottle';
import Toast from './components/Toast';
import './App.css';

interface ToastState {
  message: string;
  type: 'success' | 'info' | 'error';
  id: number;
}

function App() {
  const [bottles, setBottles] = useState<EmotionalBottle[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [userLights, setUserLights] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<ToastState | null>(null);

  // 显示Toast通知
  const showToast = (message: string, type: 'success' | 'info' | 'error') => {
    setToast({
      message,
      type,
      id: Date.now()
    });
  };

  // 加载数据
  useEffect(() => {
    const loadedBottles = loadBottlesFromStorage();
    const loadedLights = loadUserLights();

    // 如果没有数据，添加一些示例漂流瓶
    let finalBottles = loadedBottles;
    if (loadedBottles.length === 0) {
      const sampleBottles: EmotionalBottle[] = [
        {
          id: generateId(),
          content: "我喜欢一个人很久了，但是从来没有勇气告诉他。每次看到他的笑容，我的心就像被温柔的光照亮，可是我只能在原地打转，像个小丑一样。",
          timestamp: Date.now() - 2 * 60 * 60 * 1000, // 2小时前
          lightCount: 12,
          hasUserLighted: false
        },
        {
          id: generateId(),
          content: "今天又是一个人吃饭的日子。看着周围成双成对的人，我笑自己情绪太泛滥，形只影单。但是没关系，至少我还有这片海洋可以倾诉。",
          timestamp: Date.now() - 5 * 60 * 60 * 1000, // 5小时前
          lightCount: 8,
          hasUserLighted: false
        },
        {
          id: generateId(),
          content: "我的心借了你的光，是明是暗我都愿意承受。即使你永远不会知道，即使这份感情注定没有回应，我还是想把这份美好保存在心里。",
          timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1天前
          lightCount: 25,
          hasUserLighted: false
        }
      ];
      finalBottles = sampleBottles;
      saveBottlesToStorage(sampleBottles);
    }

    // 为每个漂流瓶设置用户是否已借光
    const bottlesWithLightStatus = finalBottles.map(bottle => ({
      ...bottle,
      hasUserLighted: loadedLights.has(bottle.id)
    }));

    setBottles(bottlesWithLightStatus);
    setUserLights(loadedLights);
  }, []);

  // 创建新漂流瓶
  const handleCreateBottle = (content: string) => {
    const newBottle: EmotionalBottle = {
      id: generateId(),
      content,
      timestamp: Date.now(),
      lightCount: 0,
      hasUserLighted: false
    };

    const updatedBottles = [newBottle, ...bottles];
    setBottles(updatedBottles);
    saveBottlesToStorage(updatedBottles);
    setIsCreating(false);
    showToast('你的漂流瓶已经投递到海洋中 ✨', 'success');
  };

  // 借光功能
  const handleLight = (bottleId: string) => {
    if (userLights.has(bottleId)) return;

    const updatedBottles = bottles.map(bottle =>
      bottle.id === bottleId
        ? { ...bottle, lightCount: bottle.lightCount + 1, hasUserLighted: true }
        : bottle
    );

    const updatedLights = new Set(userLights);
    updatedLights.add(bottleId);

    setBottles(updatedBottles);
    setUserLights(updatedLights);
    saveBottlesToStorage(updatedBottles);
    saveUserLights(updatedLights);
    showToast('你为这个漂流瓶借了一缕光 🌟', 'success');
  };

  return (
    <div className="app">
      <div className="floating-bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>
      
      <Header
        onCreateClick={() => setIsCreating(!isCreating)}
        isCreating={isCreating}
      />

      {isCreating && (
        <CreateBottle
          onSubmit={handleCreateBottle}
          onCancel={() => setIsCreating(false)}
        />
      )}

      <BottleList
        bottles={bottles}
        onLight={handleLight}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      
      <div className="ocean-waves">
        <div className="ocean-wave"></div>
        <div className="ocean-wave"></div>
        <div className="ocean-wave"></div>
      </div>
    </div>
  );
}

export default App;
