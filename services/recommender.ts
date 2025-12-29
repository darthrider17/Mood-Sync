import { MOCK_MUSIC_DATABASE } from "../constants";
import { AnalysisResult, MusicTrack } from "../types";

// Simple scoring algorithm
export const recommendMusic = (analysis: AnalysisResult): MusicTrack[] => {
  const { mood, energy, keywords } = analysis;

  const scoredTracks = MOCK_MUSIC_DATABASE.map((track) => {
    let score = 0;

    // 1. Mood Match (Highest Weight)
    // Check if the analyzed mood partially matches any of the track moods
    const trackMoodsLower = track.moods.map(m => m.toLowerCase());
    if (trackMoodsLower.includes(mood.toLowerCase())) {
      score += 10;
    }
    
    // Also check keywords against track moods
    keywords.forEach(keyword => {
      if (trackMoodsLower.includes(keyword.toLowerCase())) {
        score += 3;
      }
    });

    // 2. Energy Match
    if (track.energy === energy) {
      score += 5;
    } else if (
      (track.energy === 'High' && energy === 'Medium') ||
      (track.energy === 'Medium' && energy === 'Low')
    ) {
      score += 2; // Partial match
    }

    // 3. Randomization for variety (Tiny weight)
    score += Math.random();

    return { ...track, score };
  });

  // Sort by score descending and take top 4
  return scoredTracks
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 4);
};
