export type Page = 'HOME' | 'PROMOTIONS' | 'ARTICLES' | 'CONTACT';

export interface Promotion {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  longDescription: string;
  bonusPercentage: number;
  minDeposit: number;
  maxBonus: number;
  code: string;
  badge: string;
  image: string;
}

export interface Game {
  id: string;
  name: string;
  nameEn: string;
  type: 'SLOTS' | 'LIVE' | 'CARDS' | 'SPORTS';
  tag: string;
  rating: number;
  playersCount: number;
  multiplier: string;
  image: string;
  isPopular?: boolean;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'GUIDE' | 'STRATEGY' | 'NEWS';
  categoryLabel: string;
  date: string;
  readTime: string;
  author: string;
  views: number;
  image: string;
}

export interface LiveWinning {
  id: string;
  username: string;
  amount: number;
  gameName: string;
  timestamp: string;
}
