import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Art from '../components/Art.jsx';
import CoupleScene from '../components/CoupleScene.jsx';
import { art, video } from '../assets/images/index.js';
import { couple } from '../data/weddingData.js';

/* How long after the hands have clasped the bride leans in, and then the invitation opens. */
const LEAN_BEFORE_END = 2; // seconds before the film ends
const HOLD_AFTER_END = 2000; // ms the final frame is held (the slow lean finishes, then a short rest)
const FALLBACK_OPEN = 9000; // ms — opens the invitation even if the film cannot play
const CLEAR_STAGE = 900; // ms the arch, clouds and couple take to drift away before the cover dissolves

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
  const [closing, setClosing] = useState(false);
  const timers = useRef([]);
  const closed = useRef(false);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // The way out: the scenery drifts away around the clasped hands, then the
  // cover dissolves into the first page (the fade itself is the exit below).
  const close = useCallback(() => {
    if (closed.current) return;
    closed.current = true;
    if (reduceMotion) {
      onOpened();
      return;
    }
    setClosing(true);
    timers.current.push(setTimeout(onOpened, CLEAR_STAGE));
  }, [reduceMotion, onOpened]);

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
    const id = setTimeout(close, reduceMotion ? 400 : FALLBACK_OPEN);
    return () => clearTimeout(id);
  }, [started, reduceMotion, close]);

  const handleTimeUpdate = (event) => {
    const film = event.currentTarget;
    if (film.duration && film.currentTime >= film.duration - LEAN_BEFORE_END) setLeaning(true);
  };

  const handleEnded = () => {
    setLeaning(true);
    timers.current.push(setTimeout(close, HOLD_AFTER_END));
  };

  const handleOpen = () => {
    onStart?.();
    begin();
  };

  return (
    <motion.div
      className={`cover ${closing ? 'is-closing' : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation of ${couple.groom} and ${couple.bride}`}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.45 : 1.3, ease: [0.4, 0, 0.2, 1] }}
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
