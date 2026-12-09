import './responsive.css';
import './transition.css';
import { styles } from './styles';
import infoStar from '../../assets/info-star.png';

function Contacts({ handleContactClick, visible }) {
  return (
    // Fixed, transparent, full-viewport: catches a click anywhere
    // OUTSIDE the star to close it, but has no visual backdrop and no
    // scroll handling of its own, so the page underneath stays fully
    // visible and the visitor can keep scrolling/clicking it exactly
    // as if this weren't here. Always mounted (App.jsx renders it
    // unconditionally) so opening/closing can both transition — see
    // transition.css for the visible/hidden states.
    <div
      className={`info-scrim${visible ? ' info-scrim--visible' : ''}`}
      style={styles.scrim}
      onClick={handleContactClick}>
      <div
        className='info-star-wrap'
        style={styles.starWrap}
        onClick={e => e.stopPropagation()}>
        {/* A larger, heavily blurred duplicate of the same artwork,
            sitting directly behind the sharp star — a soft glow that
            traces the star's actual silhouette instead of a generic
            circular halo. */}
        <img src={infoStar} alt='' className='info-star-halo' style={styles.starHalo} />

        <img src={infoStar} alt='' className='info-star-img' style={styles.starImg} />

        <div className='info-star-text' style={styles.starText}>
          {/* Shortened to one line (was two sentences) — shorter copy
              reads cleaner at this size and leaves more of the star's
              own shape visible between this and refers below. */}
          <div style={styles.introduction} className='introduction'>
            <span>Photographer based in Budapest, Hungary.</span>
          </div>

          <div style={styles.refers} className='refers'>
            <a href='mailto:matekalicz@gmail.com'>matekalicz@gmail.com</a>
            <a href='tel:+36309563017'>+36309563017</a>
            <a
              href='https://www.instagram.com/matekalicz'
              target='_blank'
              rel='noopener noreferrer'>
              @matekalicz
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacts;
