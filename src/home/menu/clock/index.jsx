import { useEffect, useState } from 'react';

// The one quiet "it's alive" detail in the nav — a small monospace
// Budapest local time, ticking once a minute. Deliberately tiny and
// muted (see .clock in ../styles.css) and hidden on phone, where the
// nav is already tight — a single signature flourish, not a feature.
const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Budapest',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const getBudapestTime = () => formatter.format(new Date());

export const Clock = () => {
  const [time, setTime] = useState(getBudapestTime);

  useEffect(() => {
    // Align subsequent ticks to the start of each minute instead of
    // polling every second for a display that only ever shows minutes.
    let interval;
    const msToNextMinute = 60000 - (Date.now() % 60000);
    const timeout = setTimeout(() => {
      setTime(getBudapestTime());
      interval = setInterval(() => setTime(getBudapestTime()), 60000);
    }, msToNextMinute);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <span className='clock' title='Local time in Budapest'>
      {time} BUD
    </span>
  );
};
