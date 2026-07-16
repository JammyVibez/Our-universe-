export type UserType = 'hamza' | 'anne';

export interface ChatMessage {
  id: string;
  sender: UserType;
  text: string;
  timestamp: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'gif' | 'voice' | 'video';
  reactions?: { [emoji: string]: number };
  isPinned?: boolean;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  date: string;
  url: string;
  isFavorite: boolean;
  category: 'Travel' | 'First Dates' | 'Everyday Joy' | 'Milestones';
  comments?: { sender: UserType; text: string; timestamp: string }[];
  reactions?: { [emoji: string]: number };
  mood?: string;
  song?: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  photoUrl: string;
  mood: string;
  music?: string;
}

export interface LoveLetter {
  id: string;
  title: string;
  content: string;
  type: 'future' | 'anniversary' | 'birthday' | 'favorite';
  date: string;
  isOpened: boolean;
  deliveryDate?: string; // for future delivery
}

export interface BucketListItem {
  id: string;
  title: string;
  category: 'Travel' | 'Food' | 'Dream House' | 'Goals' | 'Dates' | 'Life Goals';
  completed: boolean;
  completedAt?: string;
  addedBy: UserType;
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  mood: string;
  energy: number; // 1-10
  isPrivate: boolean; // only viewable by writer
  writer: UserType;
  photos?: string[];
}

export interface AboutAnneSection {
  id: string;
  category: string;
  title: string;
  content: string;
  photoUrl?: string;
  voiceUrl?: string;
  updatedAt: string;
  updatedBy: string;
  history: { updatedAt: string; content: string; updatedBy: string }[];
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  url: string; // for stream/preview
  lyrics?: string;
  coverUrl: string;
  dedicatedBy?: UserType;
  dedicationMessage?: string;
  moodTag?: string;
}

export interface MovieSyncState {
  id: string;
  title: string;
  videoUrl: string;
  isPlaying: boolean;
  currentTime: number;
}
