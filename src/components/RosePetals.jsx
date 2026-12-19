import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { petals } from '../assets/images/index.js';
import { petalConfig } from '../data/petalConfig.js';
import { createPetalFall } from '../utils/petalFall.js';

/**
 * Red rose petals falling over the whole screen.
 *
 * While `active` is true the petals fall: a generous shower first, easing into
 * a light, endless drift. When it turns false no new petals are made and the
 * ones in the air finish their fall; turning it on again brings a new shower.
 *
 * The canvas ignores taps and clicks, and guests who have asked their device
 * for reduced motion get no petals at all. Tuning lives in data/petalConfig.js.
 */
export default function RosePetals({ active = true, config = petalConfig }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const engine = createPetalFall(canvasRef.current, petals, config);
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [reduceMotion, config]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (active) engine.start();
    else engine.stop();
  }, [active, reduceMotion, config]);

  if (reduceMotion) return null;
  return <canvas ref={canvasRef} className="petals" aria-hidden="true" />;
}
