import { useState, useRef, useCallback } from 'react';

export function useMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  const initAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/music.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }
    return audioRef.current;
  }, []);

  const toggleMusic = useCallback(async () => {
    const audio = initAudio();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Autoplay blocked or file missing — user can retry
      }
    }
  }, [initAudio, isPlaying]);

  const toggleMute = useCallback(() => {
    const audio = initAudio();
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  }, [initAudio, isMuted]);

  const stopMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  return { isPlaying, isMuted, toggleMusic, toggleMute, stopMusic, initAudio };
}
