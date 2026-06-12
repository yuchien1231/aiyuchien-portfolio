export interface Project {
  id: string;
  title: string;
  client: string;
  year: string;
  role?: string;
  type?: string;
  videoUrl?: string;
  imageUrl?: string;
  description: string;
  aspectRatio?: 'portrait' | 'landscape';
}

export enum ChatSender {
  USER = 'user',
  AI = 'ai'
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: ChatSender;
  timestamp: Date;
}

export interface GeminResponse {
  text: string;
}