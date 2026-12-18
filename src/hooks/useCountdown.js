import { useEffect, useState } from 'react';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function remaining(target) {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MINUTE),
    seconds: Math.floor((diff % MINUTE) / SECOND),
    isOver: diff === 0,
  };
}

/** Live countdown to an ISO date string, ticking once a second. */
export default function useCountdown(isoDate) {
  const target = new Date(isoDate).getTime();
  const [time, setTime] = useState(() => remaining(target));

  useEffect(() => {
    setTime(remaining(target));
    const id = setInterval(() => setTime(remaining(target)), SECOND);
    return () => clearInterval(id);
  }, [target]);

  return time;
}
