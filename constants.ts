import { MusicTrack } from './types';

// Mock database of royalty-free style tracks
export const MOCK_MUSIC_DATABASE: MusicTrack[] = [
  {
    id: '1',
    title: 'Sunrise Horizon',
    artist: 'Cinematic Waves',
    moods: ['Happy', 'Calm', 'Hopeful', 'Cinematic'],
    energy: 'Medium',
    bpm: 110,
    duration: '2:15',
    genre: 'Ambient',
    coverUrl: 'https://picsum.photos/seed/music1/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: '2',
    title: 'Urban Hustle',
    artist: 'Metro Beats',
    moods: ['Energetic', 'Determined', 'Action', 'Product'],
    energy: 'High',
    bpm: 128,
    duration: '1:45',
    genre: 'Electronic',
    coverUrl: 'https://picsum.photos/seed/music2/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: '3',
    title: 'Deep Focus',
    artist: 'Mindful State',
    moods: ['Calm', 'Focus', 'Nature', 'Travel'],
    energy: 'Low',
    bpm: 85,
    duration: '3:20',
    genre: 'Lo-Fi',
    coverUrl: 'https://picsum.photos/seed/music3/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    id: '4',
    title: 'Victory Lap',
    artist: 'Sports Anthem',
    moods: ['Energetic', 'Epic', 'Celebration', 'Party'],
    energy: 'High',
    bpm: 140,
    duration: '2:05',
    genre: 'Rock',
    coverUrl: 'https://picsum.photos/seed/music4/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  },
  {
    id: '5',
    title: 'Golden Hour',
    artist: 'Acoustic Soul',
    moods: ['Happy', 'Romantic', 'Wedding', 'Emotional'],
    energy: 'Low',
    bpm: 95,
    duration: '2:40',
    genre: 'Acoustic',
    coverUrl: 'https://picsum.photos/seed/music5/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'
  },
  {
    id: '6',
    title: 'Neon Nights',
    artist: 'Synthwave Boy',
    moods: ['Energetic', 'Retro', 'Party', 'Fashion'],
    energy: 'Medium',
    bpm: 120,
    duration: '2:30',
    genre: 'Synthwave',
    coverUrl: 'https://picsum.photos/seed/music6/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3'
  },
  {
    id: '7',
    title: 'Epic Journey',
    artist: 'Orchestral Minds',
    moods: ['Cinematic', 'Epic', 'Emotional', 'Nature'],
    energy: 'High',
    bpm: 100,
    duration: '3:10',
    genre: 'Orchestral',
    coverUrl: 'https://picsum.photos/seed/music7/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3'
  },
  {
    id: '8',
    title: 'Soft Rain',
    artist: 'Piano Dreams',
    moods: ['Calm', 'Emotional', 'Sad', 'Wedding'],
    energy: 'Low',
    bpm: 70,
    duration: '2:50',
    genre: 'Classical',
    coverUrl: 'https://picsum.photos/seed/music8/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3'
  }
];

export const ANALYSIS_PROMPT = `
Analyze the visual content provided (video frames or image). 
Determine the following attributes:
1. Visual Mood (e.g., Happy, Calm, Cinematic, Energetic, Emotional, Dark, Tech).
2. Motion Intensity (Low, Medium, High).
3. Scene Context (e.g., Travel, Wedding, Party, Product, Nature, Urban, Office).
4. Descriptive Keywords (List of 5 adjectives).

Return strictly valid JSON with this schema:
{
  "mood": "string",
  "energy": "Low" | "Medium" | "High",
  "scene": "string",
  "keywords": ["string", "string"],
  "description": "Short summary of the visual content"
}
`;
