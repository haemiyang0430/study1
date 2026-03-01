
export enum Category {
  KOREAN = '국어',
  MATH = '수학',
  ENGLISH = '영어',
  SCIENCE = '과학',
  SOCIETY = '사회',
  ETC = '기타'
}

export interface Task {
  id: string;
  title: string;
  category: Category;
  startTime: string; // HH:mm
  durationMinutes: number;
  completed: boolean;
  isStarted: boolean;
  date: string; // YYYY-MM-DD
}

export interface Goal {
  id: string;
  title: string;
  completed: boolean;
  type: 'YEARLY' | 'MONTHLY' | 'WEEKLY';
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  isAiGenerated: boolean;
  subPlans?: string[]; // AI가 생성한 세부 실천 과제
}

export interface Note {
  id: string;
  category: Category;
  imageUrl: string;
  memo: string;
  date: string;
}

export type ItemType = 'THEME' | 'AVATAR' | 'FRAME' | 'BACKGROUND';

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  type: ItemType;
  owned: boolean;
}

export interface UserProfile {
  name: string;
  age: number; // 나이 필드 추가
  gp: number;
  level: number;
  avatar: string;
  theme: string;
  frame: string; 
  background: string; 
}

export type ViewType = 'DASHBOARD' | 'SCHEDULER' | 'TIMER' | 'SHOP' | 'NOTES' | 'GAMES' | 'PROFILE_EDIT';
