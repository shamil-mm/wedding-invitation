import { motion } from 'framer-motion';
import { art } from '../assets/images/index.js';

/*
 * The lean is a slow cross-fade between the two paintings. The leaning one
 * comes in early and the upright one lets go late, so the pair never thins
 * out together and the parchment does not show through halfway.
 */
const LEAN_SECONDS = 3.2;
const LEAN_IN = { duration: LEAN_SECONDS, ease: [0.25, 0.6, 0.35, 1] };
const LEAN_OUT = { duration: LEAN_SECONDS, ease: [0.65, 0, 0.75, 0.4] };

/**
 * The seated couple seen from behind.
 * With `canLean`, a second painting (the bride resting her head on the groom's
 * shoulder) is stacked on top and cross-faded in when `leaning` becomes true.
 */
export default function CoupleScene({ canLean = false, leaning = false, className = '' }) {
  return (
    <div className={`couple-scene ${className}`} aria-hidden="true">
      <motion.img
        src={art.coupleScene}
        alt=""
        draggable={false}
        className="couple-scene__layer"
        initial={false}
        animate={{ opacity: leaning ? 0 : 1 }}
        transition={LEAN_OUT}
      />
      {canLean && (
        <motion.img
          src={art.coupleSceneLean}
          alt=""
          draggable={false}
          className="couple-scene__layer"
          initial={false}
          animate={{ opacity: leaning ? 1 : 0 }}
          transition={LEAN_IN}
        />
      )}
    </div>
  );
}
