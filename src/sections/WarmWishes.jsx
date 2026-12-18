import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Divider from '../components/Divider.jsx';
import PhotoAlbumCode from '../components/PhotoAlbumCode.jsx';
import { formatShortDate } from '../utils/submit.js';
import { art } from '../assets/images/index.js';
import { wishes } from '../data/weddingData.js';

function CornerOrnaments() {
  return ['tl', 'tr', 'bl', 'br'].map((corner) => (
    <svg key={corner} className={`wish__corner wish__corner--${corner}`} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M1 15C1 8 4 5 8 4C5 4 3 2 3 1M15 1C8 1 5 4 4 8" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <circle cx="5.5" cy="5.5" r="1.3" fill="currentColor" />
    </svg>
  ));
}

function WishCard({ wish }) {
  return (
    <li className="wish">
      <CornerOrnaments />
      <div className="wish__head">
        <h3 className="wish__name">{wish.name}</h3>
        <time className="wish__date" dateTime={wish.date}>{formatShortDate(wish.date)}</time>
      </div>
      <p className="wish__message">{wish.message}</p>
    </li>
  );
}

export default function WarmWishes({ wishList }) {
  return (
    <Section id="warm-wishes" variant="bleed" className="wish-wall" labelledBy="wish-wall-title">
      <Art src={art.autumnVine} className="wish-wall__vine wish-wall__vine--left art--fade-top" />
      <Art src={art.autumnVine} className="wish-wall__vine wish-wall__vine--right art--fade-top" />

      <Art src={art.tridentRibbon} className="wish-wall__trident" />
      <h2 id="wish-wall-title" className="script wish-wall__title">Warm Wishes</h2>
      <Divider variant="diamond" />
      <p className="lead wish-wall__intro">{wishes.listIntro}</p>

      {wishList.length > 0 ? (
        <ul className="wish-wall__list">
          {wishList.map((wish) => (
            <WishCard key={`${wish.name}-${wish.date}`} wish={wish} />
          ))}
        </ul>
      ) : (
        <p className="lead wish-wall__empty">{wishes.emptyMessage}</p>
      )}
      <Divider variant="diamond" />

      <PhotoAlbumCode />

      <Art src={art.mountains} className="wish-wall__mountains" />
    </Section>
  );
}
