import { motion } from 'framer-motion';
import { art } from '../assets/images/index.js';

/*
 * The lean, in seconds. The bride first tilts towards the groom (her figure is
 * cut out of the upright painting and swayed from where she sits), and only
 * once she has almost reached his shoulder does the second painting, with his
 * arm around her, fade in over the top. Because the two poses nearly coincide
 * by then, the change reads as one movement and not as two overlapping brides.
 */
const TILT = { duration: 2.8, ease: [0.45, 0, 0.25, 1] };
const EMBRACE_IN = { delay: 1.7, duration: 1.5, ease: [0.4, 0, 0.3, 1] };
const UPRIGHT_OUT = { delay: 2.5, duration: 0.9, ease: 'easeInOut' };

/* Where the tilted bride meets the leaning one (see .couple-scene__bride for the pivot). */
const TILTED = { rotate: 7, skewX: -12 };
const SEATED = { rotate: 0, skewX: 0 };

/**
 * The seated couple seen from behind.
 * With `canLean`, the bride rests her head on the groom's shoulder when
 * `leaning` becomes true.
 */
export default function CoupleScene({ canLean = false, leaning = false, className = '' }) {
  if (!canLean) {
    return (
      <div className={`couple-scene ${className}`} aria-hidden="true">
        <img src={art.coupleScene} alt="" draggable={false} className="couple-scene__layer" />
      </div>
    );
  }

  const uprightOpacity = { opacity: leaning ? 0 : 1 };

  return (
    <div className={`couple-scene ${className}`} aria-hidden="true">
      {/* the upright painting with the bride cut out: the groom and everything around them */}
      <motion.img
        src={art.coupleScene}
        alt=""
        draggable={false}
        className="couple-scene__layer couple-scene__setting"
        initial={false}
        animate={uprightOpacity}
        transition={UPRIGHT_OUT}
      />
      {/* the bride on her own, tilting towards him */}
      <motion.img
        src={art.coupleScene}
        alt=""
        draggable={false}
        className="couple-scene__layer couple-scene__bride"
        initial={false}
        animate={{ ...(leaning ? TILTED : SEATED), ...uprightOpacity }}
        transition={{ default: TILT, opacity: UPRIGHT_OUT }}
      />
      {/* the embrace */}
      <motion.img
        src={art.coupleSceneLean}
        alt=""
        draggable={false}
        className="couple-scene__layer"
        initial={false}
        animate={{ opacity: leaning ? 1 : 0 }}
        transition={EMBRACE_IN}
      />
    </div>
  );
}
