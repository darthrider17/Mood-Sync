export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  moods: string[];
  energy: 'Low' | 'Medium' | 'High';
  bpm: number;
  duration: string;
  genre: string;
  coverUrl: string;
  audioUrl: string; // URL to a preview mp3
}

export interface AnalysisResult {
  mood: string;
  energy: 'Low' | 'Medium' | 'High';
  scene: string;
  keywords: string[];
  description: string;
}

export type UploadStatus = 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error';

export interface FileUploadState {
  file: File | null;
  previewUrl: string | null;
  type: 'image' | 'video' | null;
}
