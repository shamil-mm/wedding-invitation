import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Divider from '../components/Divider.jsx';
import { art, photos } from '../assets/images/index.js';
import { couple, coupleNames } from '../data/weddingData.js';

function PhotoFrame({ src, alt, className }) {
  return (
    <figure className={`photo-frame ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}

export default function Couple() {
  return (
    <Section id="couple" className="couple" labelledBy="couple-title">
      <Art src={art.garland} className="couple__garland art--fade-top" />
      <Art src={art.lotusCluster} className="couple__lotus art--fade-bottom" />
      <Art src={art.lotusCluster} className="couple__lotus couple__lotus--right art--fade-bottom" />

      <Art src={art.shivaParvati} className="couple__lineart" />
      <h2 id="couple-title" className="script couple__title">The Couple</h2>
      <Divider />

      <div className="couple__photos">
        <PhotoFrame src={photos.groom} alt={couple.groom} className="photo-frame--left" />
        <PhotoFrame src={photos.bride} alt={couple.bride} className="photo-frame--right" />
        <Art src={art.lotusSpray} className="couple__spray" />
      </div>

      <p className="couple__names">
        <span className="script">{coupleNames[0]}</span>
        <span className="couple__amp" aria-label="and">&amp;</span>
        <span className="script">{coupleNames[1]}</span>
      </p>
      <Divider />
    </Section>
  );
}
