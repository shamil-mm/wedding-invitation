import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Divider from '../components/Divider.jsx';
import { art } from '../assets/images/index.js';
import { couple, families } from '../data/weddingData.js';

function Person({ name, family }) {
  return (
    <span className="invitation__person">
      <span className="script-bold invitation__name">{name}</span>
      <span className="invitation__parents">
        {family.relation} {family.parents}
      </span>
      <span className="invitation__address">{family.address}</span>
    </span>
  );
}

export default function Invitation() {
  const { groom, bride, invitationLine, closingLine } = families;

  return (
    <Section id="invitation" className="invitation" labelledBy="invitation-title">
      <Art src={art.pillar} className="invitation__pillar art--fade-ends" />
      <Art src={art.garland} className="invitation__garland art--fade-top" />

      <div className="invitation__body">
        <Art src={art.ganesha} className="invitation__ganesha" />
        <Divider />

        <p className="invitation__line">{invitationLine}</p>

        <h2 id="invitation-title" className="invitation__names">
          <Person name={couple.groom} family={groom} />
          <span className="invitation__with">with</span>
          <Person name={couple.bride} family={bride} />
        </h2>
        <Divider />

        <p className="invitation__closing">{closingLine}</p>
      </div>
    </Section>
  );
}
