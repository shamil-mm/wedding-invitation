import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import SoundToggle from './components/SoundToggle.jsx';
import ScrollCue from './components/ScrollCue.jsx';
import RosePetals from './components/RosePetals.jsx';
import Cover from './sections/Cover.jsx';
import Hero from './sections/Hero.jsx';
import Invitation from './sections/Invitation.jsx';
import DivineUnion from './sections/DivineUnion.jsx';
import Couple from './sections/Couple.jsx';
import SaveTheDate from './sections/SaveTheDate.jsx';
import Celebrations from './sections/Celebrations.jsx';
import SendWishes from './sections/SendWishes.jsx';
import WarmWishes from './sections/WarmWishes.jsx';
import ThankYou from './sections/ThankYou.jsx';

import useBackgroundMusic from './hooks/useBackgroundMusic.js';
import useStoredList from './hooks/useStoredList.js';
import { sendToEndpoint } from './utils/submit.js';
import { music, wishes } from './data/weddingData.js';

/* Adding ?open to the address skips the cover — handy for linking straight to the invitation. */
const startOpen = new URLSearchParams(window.location.search).has('open');

export default function App() {
  // `cover` holds the cover's state: null once the invitation is open.
  const [cover, setCover] = useState(startOpen ? null : { key: 0, autoPlay: false });
  const sound = useBackgroundMusic(music);
  const [guestWishes, addGuestWish] = useStoredList('wedding:wishes');

  const isOpen = cover === null;

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !isOpen);
  }, [isOpen]);

  const showCover = useCallback((autoPlay) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCover((current) => ({ key: (current?.key ?? Date.now()) + 1, autoPlay }));
  }, []);

  const handleOpened = useCallback(() => setCover(null), []);

  const handleWish = (wish) => {
    addGuestWish(wish);
    sendToEndpoint(wishes.endpoint, wish);
    document.getElementById('warm-wishes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const wishList = useMemo(() => [...guestWishes, ...wishes.samples], [guestWishes]);

  return (
    <>
      <AnimatePresence>
        {cover && (
          <Cover key={cover.key} autoPlay={cover.autoPlay} onStart={sound.start} onOpened={handleOpened} />
        )}
      </AnimatePresence>

      {/* Petals shower down as the first page is revealed, then keep falling lightly. */}
      <RosePetals active={isOpen} />

      {isOpen && <SoundToggle isOn={sound.isOn} onToggle={sound.toggle} />}
      {isOpen && <ScrollCue targetId="invitation" />}

      <main className="invite" inert={!isOpen}>
        <div className="invite__flow">
          <Hero waiting={!isOpen} />
          <Invitation />
          <DivineUnion />
          <Couple />
          <SaveTheDate />
          <Celebrations />
          <SendWishes onSubmit={handleWish} />
          <WarmWishes wishList={wishList} />
          <ThankYou onReplay={() => showCover(true)} onClose={() => showCover(false)} />
        </div>
      </main>
    </>
  );
}
