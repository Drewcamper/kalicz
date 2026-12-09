import { useEffect, useState } from 'react';
import { useImageContext } from '../../context';
import './styles.css';

// The site's one persistent "it's alive" detail — a small monospace
// clock (with seconds, so it visibly ticks) paired with the
// Instagram handle, grouped together inside a full-width white
// margin along the bottom of the viewport, on every page.
// Shows each VISITOR's own local time — read from their browser, not
// hardcoded to Budapest — labelled with the place that timezone
// implies, e.g. "14:32:05 LOS ANGELES" for someone browsing from US
// Pacific time. Deliberately tiny, muted and hidden on phone (where
// screen space is tight) — a single signature mark, not a feature.
const getViewerTimeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
};

// An IANA zone id's last segment is always the actual city/region
// name, however many segments it has — "Europe/Budapest" ->
// "Budapest", "America/Argentina/Buenos_Aires" -> "Buenos Aires".
const getLocationLabel = timeZone => {
  const segments = timeZone.split('/');
  return segments[segments.length - 1].replace(/_/g, ' ').toUpperCase();
};

const viewerTimeZone = getViewerTimeZone();
const location = getLocationLabel(viewerTimeZone);

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: viewerTimeZone,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const getLocalTime = () => formatter.format(new Date());

export const Signature = () => {
  const { phoneView } = useImageContext();
  const [time, setTime] = useState(getLocalTime);

  useEffect(() => {
    const interval = setInterval(() => setTime(getLocalTime()), 1000);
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

      <span className='signature-clock' title={`Your local time (${location})`}>
        {time} {location}
      </span>
    </div>
  );
};
