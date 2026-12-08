import { useEffect, useMemo } from 'react';
import { useImageContext } from '../../context';
import './styles.css';

// Enough tiles in a single copy that the loop feels like a long,
// unhurried filmstrip rather than a handful of photos visibly
// repeating — if the pool has fewer images than this, it's repeated
// to pad it out.
const MIN_TILES = 18;
// Roughly how many seconds each tile should stay on screen, used to
// scale the animation duration with the tile count so the strip
// always drifts at the same visual speed.
const SECONDS_PER_TILE = 3.2;
// Reserved viewport height for the strip; read back into the
// slideshow's own height calc via this CSS custom property so the
// photo above it is never partially covered.
const MARQUEE_HEIGHT = '64px';

export const ImageMarquee = () => {
  const { images } = useImageContext();

  // Reserve the strip's height for as long as it's mounted (home
  // route, desktop only — see App.jsx), then give that space back.
  useEffect(() => {
    document.documentElement.style.setProperty('--marquee-h', MARQUEE_HEIGHT);
    return () => {
      document.documentElement.style.setProperty('--marquee-h', '0px');
    };
  }, []);

  const tiles = useMemo(() => {
    if (!images?.length) return [];
    const repeats = Math.max(1, Math.ceil(MIN_TILES / images.length));
    return Array.from({ length: repeats }, () => images).flat();
  }, [images]);

  if (!tiles.length) return null;

  const duration = `${Math.round(tiles.length * SECONDS_PER_TILE)}s`;

  return (
    <div className='marquee' aria-hidden='true'>
      <div className='marquee-track' style={{ '--marquee-duration': duration }}>
        {[0, 1].map(copyIndex => (
          <div className='marquee-copy' key={copyIndex}>
            {tiles.map((image, i) => (
              <div className='marquee-tile' key={`${copyIndex}-${image.id}-${i}`}>
                <img src={image.url} alt='' loading='lazy' draggable={false} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
