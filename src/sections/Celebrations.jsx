import { CalendarDays, ChevronRight, MapPin } from 'lucide-react';
import Section from '../components/Section.jsx';
import Art from '../components/Art.jsx';
import Divider from '../components/Divider.jsx';
import { directionsUrl } from '../utils/calendar.js';
import { art, eventIcons } from '../assets/images/index.js';
import { events } from '../data/weddingData.js';

function EventItem({ event }) {
  return (
    <li className="event">
      <img className="event__icon" src={eventIcons[event.id]} alt="" aria-hidden="true" loading="lazy" />
      <div className="event__details">
        <h3 className="script event__name">{event.name}</h3>
        <p className="event__row event__when">
          <CalendarDays aria-hidden="true" strokeWidth={1.5} />
          <span>
            {event.date}
            <br />
            {event.time}
          </span>
        </p>
        <p className="event__row event__where">
          <MapPin aria-hidden="true" strokeWidth={0} fill="currentColor" />
          <span>{event.venue}</span>
        </p>
        <a
          className="event__directions"
          href={event.mapsUrl ?? directionsUrl(event.mapsQuery)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${event.name}`}
        >
          <MapPin aria-hidden="true" strokeWidth={0} fill="currentColor" />
          Get Directions
          <ChevronRight aria-hidden="true" strokeWidth={2.5} />
        </a>
      </div>
    </li>
  );
}

export default function Celebrations() {
  return (
    <Section id="celebrations" className="events" labelledBy="events-title">

      <Art src={art.ganesha} className="events__ganesha" />
      <h2 id="events-title" className="script events__title">Wedding Celebrations</h2>
      <Divider />

      <ol className="events__list">
        {events.map((event) => (
          <EventItem key={event.id} event={event} />
        ))}
      </ol>

      <div className="events__lamp">
        <Art src={art.flourish} className="events__flourish" />
        <Art src={art.lamp} className="events__lamp-art" />
        <Art src={art.flourish} className="events__flourish events__flourish--flip" />
      </div>
    </Section>
  );
}
