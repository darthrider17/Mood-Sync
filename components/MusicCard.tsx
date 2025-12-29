import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Download, Clock, Activity, Music as MusicIcon } from 'lucide-react';
import { MusicTrack } from '../types';

interface MusicCardProps {
  track: MusicTrack;
}

const MusicCard: React.FC<MusicCardProps> = ({ track }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Reset play state if source changes
    setIsPlaying(false);
  }, [track.audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      // Pause all other audios (simple implementation)
      document.querySelectorAll('audio').forEach(el => {
        if (el !== audioRef.current) {
          el.pause();
          // We can't easily set other components' state here without context, 
          // but native behavior handles the audio conflict. 
          // Ideally, we'd use a global audio context.
        }
      });
      audioRef.current.play().catch(e => console.error("Play failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  const onEnded = () => setIsPlaying(false);
  const onPause = () => setIsPlaying(false);
  const onPlay = () => setIsPlaying(true);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition-all duration-300 group shadow-lg">
      <div className="flex items-center p-4 gap-4">
        {/* Album Art / Play Button */}
        <div className="relative w-24 h-24 flex-shrink-0 rounded-md overflow-hidden bg-zinc-800">
          <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          <button 
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/20 transition-colors group/btn"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover/btn:scale-110 transition-transform">
              {isPlaying ? (
                <Pause className="w-5 h-5 text-white" fill="currentColor" />
              ) : (
                <Play className="w-5 h-5 text-white ml-1" fill="currentColor" />
              )}
            </div>
          </button>
        </div>

        {/* Info */}
        <div className="flex-grow min-w-0">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-white truncate">{track.title}</h3>
              <p className="text-zinc-400 text-sm">{track.artist}</p>
            </div>
            <span className="text-xs font-mono bg-zinc-800 text-zinc-400 px-2 py-1 rounded border border-zinc-700">
              {track.bpm} BPM
            </span>
          </div>

          <div className="flex items-center gap-3 mt-3">
             <div className="flex items-center text-xs text-zinc-500">
               <Activity className="w-3 h-3 mr-1" />
               <span className={
                 track.energy === 'High' ? 'text-red-400' : 
                 track.energy === 'Medium' ? 'text-yellow-400' : 'text-blue-400'
               }>
                 {track.energy} Energy
               </span>
             </div>
             <div className="flex items-center text-xs text-zinc-500">
               <Clock className="w-3 h-3 mr-1" />
               {track.duration}
             </div>
             <div className="flex items-center text-xs text-zinc-500">
               <MusicIcon className="w-3 h-3 mr-1" />
               {track.genre}
             </div>
          </div>
          
          <div className="flex flex-wrap gap-1 mt-2">
            {track.moods.map(mood => (
              <span key={mood} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                {mood}
              </span>
            ))}
          </div>
        </div>

        {/* Action */}
        <div className="flex flex-col gap-2 pl-4 border-l border-zinc-800">
          <button className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-purple-400 transition-colors" title="Download Mock">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        src={track.audioUrl} 
        onEnded={onEnded}
        onPause={onPause}
        onPlay={onPlay}
      />
    </div>
  );
};

export default MusicCard;
