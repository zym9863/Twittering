// 情绪漂流瓶的数据结构
export interface EmotionalBottle {
  id: string;
  content: string;
  timestamp: number;
  lightCount: number; // 借光数量
  hasUserLighted?: boolean; // 当前用户是否已经借光
}

// 应用状态类型
export interface AppState {
  bottles: EmotionalBottle[];
  isCreating: boolean;
}

// 创建漂流瓶的表单数据
export interface CreateBottleForm {
  content: string;
}
