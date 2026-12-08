import { useEffect, useState } from 'react';
import { useImageContext } from '../../context';
import './styles.css';

// The site's one persistent "it's alive" detail — a small monospace
// Budapest clock (with seconds, so it visibly ticks) paired with the
// Instagram handle, grouped together inside a full-width white
// margin along the bottom of the viewport, on every page.
// Deliberately tiny, muted and hidden on phone (where screen space is
// tight) — a single signature mark, not a feature.
const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Budapest',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const getBudapestTime = () => formatter.format(new Date());

export const Signature = () => {
  const { phoneView } = useImageContext();
  const [time, setTime] = useState(getBudapestTime);

  useEffect(() => {
    const interval = setInterval(() => setTime(getBudapestTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (phoneView) return null;

  return (
    <div className='signature'>
      <a
        href='https://www.instagram.com/matekalicz'
        target='_blank'
        rel='noopener noreferrer'
        className='signature-ig'>
        @matekalicz
      </a>

      <span className='signature-clock' title='Local time in Budapest'>
        {time} BUD
      </span>
    </div>
  );
};
