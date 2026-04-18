import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music as MusicIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI Generator',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12',
    cover: 'https://picsum.photos/seed/cyber/200/200'
  },
  {
    id: '2',
    title: 'Neon Dreams',
    artist: 'SynthMind',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05',
    cover: 'https://picsum.photos/seed/neon/200/200'
  },
  {
    id: '3',
    title: 'Glitch Horizon',
    artist: 'ByteBeat',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:22',
    cover: 'https://picsum.photos/seed/glitch/200/200'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-6 w-full max-w-sm neon-border-magenta">
      <div className="flex flex-col items-center gap-6">
        {/* Album Art */}
        <motion.div 
          key={currentTrack.id}
          initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>

        {/* Track Info */}
        <div className="text-center">
          <h3 className="font-display text-xl font-bold text-fuchsia-400 neon-text-magenta">{currentTrack.title}</h3>
          <p className="text-zinc-400 font-medium">{currentTrack.artist}</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full space-y-2">
          <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-fuchsia-500 neon-border-magenta"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            <span>Progress: {Math.round(progress)}%</span>
            <span>Live Feed</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-8">
          <button 
            onClick={skipBackward}
            className="text-zinc-400 hover:text-fuchsia-400 transition-colors cursor-pointer"
          >
            <SkipBack size={24} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-14 h-14 bg-fuchsia-600 rounded-full flex items-center justify-center text-white hover:bg-fuchsia-500 transition-all shadow-[0_0_20px_rgba(217,70,239,0.3)] cursor-pointer"
          >
            {isPlaying ? <Pause size={28} /> : <Play size={28} className="translate-x-0.5" />}
          </button>
          <button 
            onClick={skipForward}
            className="text-zinc-400 hover:text-fuchsia-400 transition-colors cursor-pointer"
          >
            <SkipForward size={24} />
          </button>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />
    </div>
  );
};
