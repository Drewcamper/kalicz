import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useImageContext } from '../../context';
import './styles.css';

// Category pages (Event / Table / On Set) are the only ones with a
// grid below their slideshow — showing the "Index" jump-link only
// there, and querying '.category-grid' directly (rather than wiring
// a ref/callback down from whichever CategoryPage happens to be
// mounted) keeps this component decoupled from them entirely.
const CATEGORY_PATHS = ['/event', '/table', '/on-set'];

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

// A per-photo "REF" code in the bottom-left corner, mirroring the
// clock on the right — purely decorative (it has no bearing on the
// actual photo: not real EXIF, not a camera setting), but genuinely
// per-image rather than a static label: derived from the image's own
// id, so it changes as the visitor pages through a slideshow and is
// stable for a given photo across visits/reloads. A simple string
// hash (not cryptographic — doesn't need to be) folded down to 6 hex
// characters, same shape as a device serial or a git short-hash.
const refCodeFor = image => {
  const key = image?.id || image?.name || image?.url || '';
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16).toUpperCase().padStart(6, '0').slice(-6);
};

export const Signature = () => {
  const { phoneView, currentSlideshowImage } = useImageContext();
  const routerLocation = useLocation();
  const [time, setTime] = useState(getLocalTime);

  useEffect(() => {
    const interval = setInterval(() => setTime(getLocalTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (phoneView) return null;

  const showIndexLink = CATEGORY_PATHS.includes(routerLocation.pathname);

  const scrollToGrid = () => {
    document
      .querySelector('.category-grid')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className='signature'>
      {/* Only present wherever a Slideshow is actually mounted (home,
          or a category page) — `margin-right: auto` on it (see
          styles.css) is what pushes it to the opposite end of the bar
          from the ig handle/clock, without disturbing their layout on
          pages that have no slideshow at all (Admin). */}
      {currentSlideshowImage && (
        <span className='signature-meta' title='Per-photo reference code'>
          REF {refCodeFor(currentSlideshowImage)}
        </span>
      )}

      {/* Faint, centered — same type as the ig handle/clock either
          side of it, just upper-cased — so it reads as part of this
          one signature mark rather than a separate UI control. Only
          shown on Event/Table/On Set, the only pages where there's
          actually a grid below the slideshow to jump to. */}
      {showIndexLink && (
        <button type='button' className='signature-index' onClick={scrollToGrid}>
          index
        </button>
      )}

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
