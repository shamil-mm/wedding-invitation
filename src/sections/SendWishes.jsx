import { useState } from 'react';
import { Pencil, Send, User } from 'lucide-react';
import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Divider from '../components/Divider.jsx';
import Field from '../components/Field.jsx';
import PillButton from '../components/PillButton.jsx';
import { art } from '../assets/images/index.js';
import { openInNewTab, whatsappUrl } from '../utils/submit.js';
import { coupleNames, wishes } from '../data/weddingData.js';

/* The message that arrives on WhatsApp. */
const whatsappText = (name, message) =>
  `Wedding wishes for ${coupleNames[0]} & ${coupleNames[1]}\n\nFrom: ${name}\n\n${message}`;

export default function SendWishes({ onSubmit }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const guest = name.trim();
    const wish = message.trim();
    if (!guest || !wish) return;

    // Opens WhatsApp with the wish typed in; the guest presses send there.
    openInNewTab(whatsappUrl(wishes.whatsappNumber, whatsappText(guest, wish)));

    onSubmit({ name: guest, message: wish, date: new Date().toISOString() });
    setName('');
    setMessage('');
    setSent(true);
  };

  return (
    <Section id="send-wishes" className="wish-form" labelledBy="wish-form-title">
      <Art src={art.jasmineBranch} className="wish-form__jasmine art--fade-top" />
      <Art src={art.jasmineBranch} className="wish-form__jasmine wish-form__jasmine--left art--fade-top" />
      <Art src={art.lotusPond} className="wish-form__pond" />

      <Art src={art.envelope} className="wish-form__envelope" />
      <h2 id="wish-form-title" className="script wish-form__title">Send Your Wishes</h2>
      <Divider variant="diamond" />
      <p className="lead wish-form__intro">{wishes.intro}</p>

      <form className="form" onSubmit={handleSubmit}>
        <Field
          icon={User}
          label="Your Name"
          value={name}
          onChange={(e) => { setName(e.target.value); setSent(false); }}
          autoComplete="name"
          maxLength={60}
          required
        />
        <Field
          icon={Pencil}
          label="Your Wish..."
          multiline
          rows={3}
          value={message}
          onChange={(e) => { setMessage(e.target.value); setSent(false); }}
          maxLength={400}
          required
        />
        <PillButton type="submit" className="pill--gilded wish-form__submit">
          <Send aria-hidden="true" strokeWidth={1.6} />
          Send Wish
        </PillButton>
        <p className="form__status" role="status">
          {sent ? 'WhatsApp is opening with your wish — press send there to deliver it.' : ''}
        </p>
      </form>
    </Section>
  );
}
