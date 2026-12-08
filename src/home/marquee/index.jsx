import { useEffect, useMemo } from 'react';
import { useImageContext } from '../../context';
import './styles.css';

// Enough tiles in a single copy that the loop feels like a long,
// unhurried filmstrip rather than a handful of photos visibly
// repeating — if the whole site's pool has fewer images than this,
// it's repeated to pad it out.
const MIN_TILES = 24;
// Portrait frame ratio (width / height) and the strip's height —
// matches the reference's proportions at a scale that fits a quiet
// footer strip. 88px (up from an initial 64px) is the ceiling that
// still keeps the slideshow's own height loss under the requested
// 20% on realistic desktop windows: at a 700px-tall viewport (already
// a short one — --nav-h is 29px), 88 / (700 - 29) ≈ 13%; even at a
// quite short 560px window it's still only ≈ 17%.
const TILE_RATIO = 2 / 3;
const MARQUEE_HEIGHT = 88;
const GAP = 6;
// Drift speed in px/s, measured directly off lauracsocsan.com's own
// running strip (its container travels a fixed distance on a linear
// CSS transition; sampling its live transform twice, 2s apart, gives
// a steady ~140px/s regardless of how many images it's cycling).
const SPEED_PX_PER_SEC = 140;

// Deterministic-enough Fisher–Yates — just needs to feel random, not
// be cryptographically so.
const shuffle = list => {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const ImageMarquee = () => {
  const { loaderImagesByCategory } = useImageContext();

  // Reserve the strip's height for as long as it's mounted (home
  // route, desktop only — see App.jsx), then give that space back.
  useEffect(() => {
    document.documentElement.style.setProperty('--marquee-h', `${MARQUEE_HEIGHT}px`);
    return () => {
      document.documentElement.style.setProperty('--marquee-h', '0px');
    };
  }, []);

  // Pull from every category (Selected Works / Event / Table / On
  // Set) — not just the homepage's own pool — and shuffle them
  // together, so the strip is a cross-section of the whole site.
  const pool = useMemo(
    () => shuffle(Object.values(loaderImagesByCategory || {}).flat()),
    [loaderImagesByCategory],
  );

  const tiles = useMemo(() => {
    if (!pool.length) return [];
    const repeats = Math.max(1, Math.ceil(MIN_TILES / pool.length));
    return Array.from({ length: repeats }, () => pool).flat();
  }, [pool]);

  if (!tiles.length) return null;

  const tileWidth = MARQUEE_HEIGHT * TILE_RATIO;
  // Width of one copy (N tiles + the gaps between them) — the track
  // holds two of these back to back, and the keyframes slide it by
  // exactly one copy's width (translateX(-50%)), so this distance at
  // SPEED_PX_PER_SEC gives the animation's duration.
  const copyWidth = tiles.length * tileWidth + (tiles.length - 1) * GAP;
  const duration = `${(copyWidth / SPEED_PX_PER_SEC).toFixed(2)}s`;

  return (
    <div className='marquee' aria-hidden='true'>
      <div
        className='marquee-track'
        style={{
          '--marquee-duration': duration,
          '--marquee-ratio': TILE_RATIO,
          '--marquee-gap': `${GAP}px`,
        }}>
        {[0, 1].map(copyIndex =>
          tiles.map((image, i) => (
            <div className='marquee-tile' key={`${copyIndex}-${image.id}-${i}`}>
              <img src={image.url} alt='' loading='lazy' draggable={false} />
            </div>
          )),
        )}
      </div>
    </div>
  );
};
