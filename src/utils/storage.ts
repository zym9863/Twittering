import type { EmotionalBottle } from '../types';

const STORAGE_KEY = 'twittering_bottles';
const USER_LIGHTS_KEY = 'twittering_user_lights';

// 保存漂流瓶到本地存储
export const saveBottlesToStorage = (bottles: EmotionalBottle[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bottles));
  } catch (error) {
    console.error('保存漂流瓶失败:', error);
  }
};

// 从本地存储加载漂流瓶
export const loadBottlesFromStorage = (): EmotionalBottle[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('加载漂流瓶失败:', error);
  }
  return [];
};

// 保存用户借光记录
export const saveUserLights = (lightedBottles: Set<string>): void => {
  try {
    localStorage.setItem(USER_LIGHTS_KEY, JSON.stringify(Array.from(lightedBottles)));
  } catch (error) {
    console.error('保存借光记录失败:', error);
  }
};

// 加载用户借光记录
export const loadUserLights = (): Set<string> => {
  try {
    const stored = localStorage.getItem(USER_LIGHTS_KEY);
    if (stored) {
      return new Set(JSON.parse(stored));
    }
  } catch (error) {
    console.error('加载借光记录失败:', error);
  }
  return new Set();
};

// 生成唯一ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// 格式化时间显示
export const formatTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  
  if (diff < minute) {
    return '刚刚';
  } else if (diff < hour) {
    return `${Math.floor(diff / minute)}分钟前`;
  } else if (diff < day) {
    return `${Math.floor(diff / hour)}小时前`;
  } else if (diff < week) {
    return `${Math.floor(diff / day)}天前`;
  } else if (diff < month) {
    return `${Math.floor(diff / week)}周前`;
  } else {
    return `${Math.floor(diff / month)}个月前`;
  }
};
