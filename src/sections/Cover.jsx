import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Art from '../components/Art.jsx';
import CoupleScene from '../components/CoupleScene.jsx';
import { art, video } from '../assets/images/index.js';
import { couple } from '../data/weddingData.js';

/* How long after the hands have clasped the bride leans in, and then the invitation opens. */
const LEAN_BEFORE_END = 1.6; // seconds before the film ends
const HOLD_AFTER_END = 1500; // ms the final frame is held
const FALLBACK_OPEN = 9000; // ms — opens the invitation even if the film cannot play

/**
 * Full-screen cover. Tapping the button plays the film of the two hands
 * reaching for each other and clasping; the bride then leans onto the groom
 * and the invitation is revealed.
 */
export default function Cover({ autoPlay = false, onStart, onOpened }) {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [leaning, setLeaning] = useState(false);

  const begin = useCallback(() => {
    setStarted(true);
    const film = videoRef.current;
    if (!film) return;
    film.currentTime = 0;
    film.play().catch(() => {
      /* playback refused: the fallback timer below still opens the invitation */
    });
  }, []);

  // "Replay" on the last page re-mounts the cover with autoPlay set.
  useEffect(() => {
    if (autoPlay) begin();
  }, [autoPlay, begin]);

  useEffect(() => {
    if (!started) return undefined;
    const id = setTimeout(onOpened, reduceMotion ? 400 : FALLBACK_OPEN);
    return () => clearTimeout(id);
  }, [started, reduceMotion, onOpened]);

  const handleTimeUpdate = (event) => {
    const film = event.currentTarget;
    if (film.duration && film.currentTime >= film.duration - LEAN_BEFORE_END) setLeaning(true);
  };

  const handleEnded = () => {
    setLeaning(true);
    setTimeout(onOpened, HOLD_AFTER_END);
  };

  const handleOpen = () => {
    onStart?.();
    begin();
  };

  return (
    <motion.div
      className="cover"
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation of ${couple.groom} and ${couple.bride}`}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      <div className="cover__stage">
        <video
          ref={videoRef}
          className={`cover__film ${started ? 'is-playing' : ''}`}
          src={video.hands}
          poster={video.handsPoster}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />

        <Art src={art.clouds} className="cover__clouds" eager />
        <Art src={art.coverArch} className="cover__arch" eager />
        <Art src={art.tridentDamaru} className="cover__trident" eager />

        <CoupleScene canLean leaning={leaning} className="cover__couple" />

        {!started && (
          <button type="button" className="cover__button" onClick={handleOpen} autoFocus>
            Tap to open
          </button>
        )}
      </div>
    </motion.div>
  );
}
