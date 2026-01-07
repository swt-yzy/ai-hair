
export type ViewState = 'home' | 'match' | 'custom' | 'library' | 'profile';

export interface HairstyleResult {
  id: string;
  name: string;
  description: string;
  style: string;
  matchScore?: number;
  imageUrl: string;
  date: string;
  isFavorite: boolean;
  length: 'short' | 'medium' | 'long';
}

export interface UserProfile {
  name: string;
  id: string;
  vip: boolean;
  points: number;
  generations: number;
  avatar: string;
  preferences: {
    gender: 'male' | 'female' | 'universal';
    faceTags: string[];
  };
}
