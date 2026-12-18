import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Bells from '../components/Bells.jsx';
import Divider from '../components/Divider.jsx';
import PillButton from '../components/PillButton.jsx';
import useCountdown from '../hooks/useCountdown.js';
import { downloadIcs, googleCalendarUrl } from '../utils/calendar.js';
import { art } from '../assets/images/index.js';
import { calendarEvent, weddingDate } from '../data/weddingData.js';

const UNITS = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['minutes', 'Minutes'],
  ['seconds', 'Seconds'],
];

const pad = (value) => String(value).padStart(2, '0');

export default function SaveTheDate() {
  const time = useCountdown(weddingDate.start);

  return (
    <Section id="save-the-date" className="date" labelledBy="date-title">
      <Bells className="date__bells art--fade-top" />
      <Art src={art.kalash} className="date__kalash" />

      <Art src={art.tridentDamaru} className="date__trident" />
      <h2 id="date-title" className="caps date__title">Save the date</h2>
      <Divider />

      <p className="date__day">{weddingDate.day}</p>
      <p className="caps date__month">{weddingDate.monthYear}</p>
      <p className="date__time">
        {weddingDate.weekday} <span aria-hidden="true">|</span> {weddingDate.timeRange}
      </p>
      <p className="date__malayalam">{weddingDate.malayalamDate}</p>
      <Divider />

      <p className="date__label">{weddingDate.countdownLabel}</p>
      <div className="countdown" role="timer" aria-label="Time remaining until the wedding">
        {UNITS.map(([key, label]) => (
          <div className="countdown__box" key={key}>
            <span className="countdown__value">{key === 'days' ? time.days : pad(time[key])}</span>
            <span className="countdown__unit">{label}</span>
          </div>
        ))}
      </div>

      <div className="date__actions">
        <PillButton onClick={() => downloadIcs(calendarEvent)}>Add to Apple Calendar</PillButton>
        <PillButton variant="outline" href={googleCalendarUrl(calendarEvent)}>
          Add to Google Calendar
        </PillButton>
      </div>
    </Section>
  );
}
