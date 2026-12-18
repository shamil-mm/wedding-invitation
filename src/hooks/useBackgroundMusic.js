import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Background music controlled by the sound button.
 * With no `src` configured the button still toggles, it just has nothing to play.
 */
export default function useBackgroundMusic({ src, volume = 0.6 }) {
  const audioRef = useRef(null);
  const [isOn, setIsOn] = useState(true);

  useEffect(() => {
    if (!src) return undefined;
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src, volume]);

  /** Call from a user gesture (the cover tap) so browsers allow playback. */
  const start = useCallback(() => {
    if (isOn) audioRef.current?.play().catch(() => {});
  }, [isOn]);

  const toggle = useCallback(() => {
    setIsOn((on) => {
      const audio = audioRef.current;
      if (audio) {
        if (on) audio.pause();
        else audio.play().catch(() => {});
      }
      return !on;
    });
  }, []);

  return { isOn, start, toggle };
}
