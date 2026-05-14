// 9 个人格维度。budget 表示"愿意花钱程度"，越高越能匹配高消费城市。
export const DIMENSIONS = [
  "chill",
  "party",
  "culture",
  "nature",
  "food",
  "shopping",
  "budget",
  "adventure",
  "aesthetic",
] as const;

export type Dimension = (typeof DIMENSIONS)[number];

export type Vector = Record<Dimension, number>;

export interface Option {
  label: string;        // 选项展示文案
  weights: Partial<Vector>;
}

export interface Question {
  id: number;           // 1..10
  title: string;
  emoji?: string;
  options: Option[];    // 长度固定 4
}

export interface City {
  slug: string;
  nameCn: string;
  nameEn: string;
  country: string;
  emoji: string;            // 用 emoji 当封面，零图床
  gradient: string;         // tailwind gradient class，用于卡片背景
  tagline: string;          // 一句标题
  personality: string;      // "你是 XX 型人格"
  description: string;      // 主体文案 80~120 字
  highlights: string[];     // 3 条做的事
  bestMonths: string;       // "3-4 月 / 10-11 月"
  budgetLevel: 1 | 2 | 3 | 4 | 5;
  vector: Vector;
}

export interface Recommendation {
  city: City;
  score: number;
}
