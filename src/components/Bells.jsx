import { art } from '../assets/images/index.js';

/**
 * The hanging temple bells, swaying very slightly.
 *
 * The bells are one painting. It is drawn twice and each copy is clipped to one
 * half — the higher bell, and the lower bell with its marigold strand — so the
 * two can swing from the tops of their own chains, a little out of step, the
 * way separately hung objects do. The motion is defined in components.css.
 */
export default function Bells({ className = '', eager = false }) {
  const image = {
    src: art.bells,
    alt: '',
    draggable: false,
    loading: eager ? 'eager' : 'lazy',
    decoding: 'async',
  };

  return (
    <div className={`art bells ${className}`} aria-hidden="true">
      <img {...image} className="bells__part bells__part--high" />
      <img {...image} className="bells__part bells__part--low" />
    </div>
  );
}
