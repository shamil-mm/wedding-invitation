import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/*
 * A small hint at the foot of the first page that there is more below.
 * It fades in once the page has unfolded, and steps aside as soon as the
 * guest starts scrolling. Tapping it glides to the next section.
 */
export default function ScrollCue({ targetId }) {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const goDown = () => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <button
      type="button"
      className={atTop ? 'scroll-cue' : 'scroll-cue is-hidden'}
      onClick={goDown}
      tabIndex={atTop ? 0 : -1}
      aria-hidden={!atTop}
      aria-label="Scroll down to the invitation"
    >
      <span className="scroll-cue__inner">
        <span className="caps scroll-cue__label">Scroll</span>
        <span className="scroll-cue__ring">
          <ChevronDown aria-hidden="true" strokeWidth={1.6} />
        </span>
      </span>
    </button>
  );
}
