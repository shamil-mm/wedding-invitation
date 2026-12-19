import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Bells from '../components/Bells.jsx';
import Divider from '../components/Divider.jsx';
import { art } from '../assets/images/index.js';
import { coupleNames } from '../data/weddingData.js';

/* `waiting` is true while the cover is still up: the page then unfolds as the cover dissolves. */
export default function Hero({ waiting = false }) {
  return (
    <Section id="hero" className="hero" labelledBy="hero-title" hold={waiting}>
      <Bells className="hero__bells" eager />
      <Art src={art.om} className="hero__om" eager />

      <h1 id="hero-title" className="hero__title">
        <span className="caps hero__kicker">The wedding of</span>
        <Divider />
        <span className="script-bold hero__name">{coupleNames[0]}</span>
        <span className="hero__amp" aria-label="and">&amp;</span>
        <span className="script-bold hero__name">{coupleNames[1]}</span>
      </h1>
      <Divider />

      <Art src={art.lotusCluster} className="hero__lotus art--fade-bottom" eager />
      <div className="hero__hands art" aria-hidden="true">
        <img src={art.handsClasped} alt="" draggable={false} />
      </div>
    </Section>
  );
}
