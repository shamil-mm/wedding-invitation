import { useState } from 'react';
import { RotateCcw, Share2, X } from 'lucide-react';
import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Divider from '../components/Divider.jsx';
import PillButton from '../components/PillButton.jsx';
import { art } from '../assets/images/index.js';
import { share, thankYou } from '../data/weddingData.js';

export default function ThankYou({ onReplay, onClose }) {
  const [shareStatus, setShareStatus] = useState('');

  const handleShare = async () => {
    const payload = { title: share.title, text: share.text, url: window.location.href.split('?')[0] };
    try {
      if (navigator.share) {
        await navigator.share(payload);
        return;
      }
      await navigator.clipboard.writeText(payload.url);
      setShareStatus('Link copied — paste it anywhere to share.');
    } catch (error) {
      if (error?.name !== 'AbortError') setShareStatus('Copy the address from your browser to share.');
    }
  };

  return (
    <Section id="thank-you" className="thanks" labelledBy="thanks-title">
      <Art src={art.potStool} className="thanks__corner" />

      <h2 id="thanks-title" className="script thanks__title">Thank You</h2>
      <Divider variant="lotus" />
      <p className="lead thanks__message">{thankYou.message}</p>
      <Divider variant="diamond" />

      <p className="thanks__label">{thankYou.hostsLabel}</p>
      <p className="thanks__hosts">{thankYou.hosts}</p>

      <p className="thanks__contact">
        {thankYou.contactLabel}
        <span>
          {thankYou.phones.map((phone) => (
            <a key={phone} href={`tel:+91${phone}`}>{phone}</a>
          ))}
        </span>
      </p>

      <div className="thanks__actions">
        <PillButton variant="outline" onClick={onReplay}>
          <RotateCcw aria-hidden="true" strokeWidth={1.8} />
          Replay
        </PillButton>
        <PillButton variant="outline" onClick={handleShare}>
          <Share2 aria-hidden="true" strokeWidth={1.8} />
          Share
        </PillButton>
        <PillButton variant="outline" onClick={onClose} className="thanks__close">
          <X aria-hidden="true" strokeWidth={1.8} />
          Close
        </PillButton>
      </div>
      <p className="form__status" role="status">{shareStatus}</p>
    </Section>
  );
}
