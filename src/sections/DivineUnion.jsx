import { Fragment } from 'react';
import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Divider from '../components/Divider.jsx';
import { art } from '../assets/images/index.js';
import { divineUnion } from '../data/weddingData.js';

export default function DivineUnion() {
  return (
    <Section id="divine-union" variant="bleed" className="union" labelledBy="union-title">
      <Art src={art.divineUnion} className="union__painting" />

      <div className="union__body">
        <Art src={art.tridentRibbon} className="union__trident" />
        <h2 id="union-title" className="union__title">{divineUnion.title}</h2>

        {divineUnion.paragraphs.map((text, index) => (
          <Fragment key={text}>
            {index > 0 && <Divider variant="lotus" />}
            <p className="union__text">{text}</p>
          </Fragment>
        ))}
      </div>

      <Art src={art.marigold} className="union__marigold union__marigold--left" />
      <Art src={art.marigold} className="union__marigold union__marigold--right" />
      <Art src={art.marigold} className="union__marigold union__marigold--small" />
    </Section>
  );
}
