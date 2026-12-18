import { motion } from 'framer-motion';
import { art } from '../assets/images/index.js';

const FADE = { duration: 1.3, ease: [0.4, 0, 0.2, 1] };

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
        transition={FADE}
      />
      {canLean && (
        <motion.img
          src={art.coupleSceneLean}
          alt=""
          draggable={false}
          className="couple-scene__layer"
          initial={false}
          animate={{ opacity: leaning ? 1 : 0 }}
          transition={FADE}
        />
      )}
    </div>
  );
}
