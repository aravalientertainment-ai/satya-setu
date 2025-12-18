'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';
import type { Sahitya } from '@/types/sahitya';

type AudioPlayerState = {
  currentTrack: Sahitya | null;
  isPlaying: boolean;
  progress: number;
  mode: 'Single' | 'Character-wise';
  audioDataUri: string | null;
};

type AudioPlayerContextType = {
  playerState: AudioPlayerState;
  play: (track: Sahitya, audioDataUri: string) => void;
  pause: () => void;
  resume: () => void;
  close: () => void;
  setPlayerState: React.Dispatch<React.SetStateAction<AudioPlayerState>>;
};

const AudioPlayerContext = createContext<AudioPlayerContextType | undefined>(undefined);

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const [playerState, setPlayerState] = useState<AudioPlayerState>({
    currentTrack: null,
    isPlaying: false,
    progress: 0,
    mode: 'Single',
    audioDataUri: null,
  });

  const play = (track: Sahitya, audioDataUri: string) => {
    setPlayerState({
      currentTrack: track,
      isPlaying: true,
      progress: 0,
      mode: track.audioReadingMode,
      audioDataUri: audioDataUri,
    });
  };

  const pause = () => {
    setPlayerState(prev => ({ ...prev, isPlaying: false }));
  };

  const resume = () => {
    setPlayerState(prev => ({ ...prev, isPlaying: true }));
  };

  const close = () => {
    setPlayerState({
      currentTrack: null,
      isPlaying: false,
      progress: 0,
      mode: 'Single',
      audioDataUri: null,
    });
  };

  return (
    <AudioPlayerContext.Provider value={{ playerState, setPlayerState, play, pause, resume, close }}>
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  const context = useContext(AudioPlayerContext);
  if (context === undefined) {
    throw new Error('useAudioPlayer must be used within an AudioPlayerProvider');
  }
  return context;
}
