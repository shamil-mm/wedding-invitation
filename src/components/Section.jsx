import { useRef } from 'react';
import { useInView } from 'framer-motion';

/**
 * One page of the invitation.
 * variant="card" and variant="bleed" are styling hooks; see components.css.
 *
 * The section itself is never hidden, so its background colour is on screen
 * from the start. Only its contents fade in, the first time the section
 * scrolls into view (the `.reveal` rules in components.css).
 */
export default function Section({ id, variant = 'card', className = '', labelledBy, children }) {
  const ref = useRef(null);
  const isVisible = useInView(ref, { once: true, amount: 0.12 });

  const classes = [variant === 'card' ? 'card' : 'bleed', 'reveal', isVisible && 'is-visible', className]
    .filter(Boolean)
    .join(' ');

  return (
    <section ref={ref} id={id} className={classes} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
