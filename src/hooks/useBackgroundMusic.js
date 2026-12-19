import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Background music controlled by the sound button.
 *
 * Browsers only allow sound after the visitor has tapped or clicked, so the
 * music begins with `start` (called from the cover's "Tap to open") or, when
 * the cover is skipped, with the first tap anywhere on the page. Tapping
 * elsewhere on the cover does not start it.
 * `isOn` is what the sound button shows; `toggle` mutes and un-mutes.
 */
export default function useBackgroundMusic({ src, volume = 0.6 }) {
  const audioRef = useRef(null);
  const isOnRef = useRef(true);
  const [isOn, setIsOn] = useState(true);

  const play = useCallback(() => {
    audioRef.current?.play().catch(() => {
      /* refused (no tap yet) or the file is missing: stay silent */
    });
  }, []);

  useEffect(() => {
    if (!src) return undefined;

    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = volume;
    audioRef.current = audio;

    // Cover skipped (?open): start on the first tap. A tap on the sound
    // button itself is left to `toggle`. Taps on the cover are ignored: there
    // the music waits for "Tap to open", which calls `start`.
    const onFirstTap = (event) => {
      if (event.target.closest?.('.sound-toggle')) return;
      if (event.target.closest?.('.cover')) return;
      window.removeEventListener('pointerdown', onFirstTap);
      if (isOnRef.current && audio.paused) play();
    };
    window.addEventListener('pointerdown', onFirstTap);

    // Fall silent when the tab or the phone screen is put away; pick up again on return.
    const onVisibility = () => {
      if (document.hidden) audio.pause();
      else if (isOnRef.current && audio.currentTime > 0) play();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pointerdown', onFirstTap);
      document.removeEventListener('visibilitychange', onVisibility);
      audio.pause();
      audioRef.current = null;
    };
  }, [src, volume, play]);

  /** Call from a user gesture (the cover tap) so browsers allow playback. */
  const start = useCallback(() => {
    if (isOnRef.current) play();
  }, [play]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;

    // Shown as "on" but nothing is playing yet (the music was never allowed
    // to start): this tap starts it instead of muting silence.
    if (isOnRef.current && audio && audio.paused) {
      play();
      return;
    }

    const next = !isOnRef.current;
    isOnRef.current = next;
    setIsOn(next);
    if (next) play();
    else audio?.pause();
  }, [play]);

  return { isOn, start, toggle };
}
