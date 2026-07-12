export type CategorySlug =
  | 'sea'
  | 'sunset'
  | 'nature'
  | 'flower'
  | 'shrine'
  | 'park'
  | 'gourmet'
  | 'event'
  | 'spot'
  | 'other';

export interface Category {
  slug: CategorySlug;
  name: string;
  icon: string; // lucide風アイコン名の代わりに簡易アイコンキーを使用
  color: string; // tailwindのcategoryカラーキー
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  bio?: string;
}

export interface Comment {
  id: string;
  photoId: string;
  userName: string;
  userAvatar: string;
  text: string;
  postedAt: string;
}

export interface Photo {
  id: string;
  title: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  userId: string;
  userName: string;
  userAvatar: string;
  category: CategorySlug;
  likes: number;
  postedAt: string;
  location: string;
  lat: number;
  lng: number;
  description: string;
  rank?: number;
}

export interface EventItem {
  id: string;
  title: string;
  image: string;
  date: string;
  location: string;
  description: string;
  category: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'お知らせ' | 'メンテナンス' | 'イベント' | 'キャンペーン';
  body: string;
}
