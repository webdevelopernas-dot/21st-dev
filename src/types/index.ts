export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface ComponentItem {
  id: string;
  title: string;
  author: {
    name: string;
    avatar: string;
  };
  previewImage: string;
  category: string;
  tags: string[];
  views: number;
  likes: number;
}

export interface Theme {
  id: string;
  name: string;
  author: string;
  previewImage: string;
  colors: string[];
}

export interface Template {
  id: string;
  title: string;
  description: string;
  previewImage: string;
  tags: string[];
}
