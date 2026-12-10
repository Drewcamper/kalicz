import { Link, NavLink } from 'react-router-dom';
import { useImageContext } from '../../context';
import { CATEGORIES } from '../../constants/categories';
import './styles.css';

export const Menu = ({ onContactClick }) => {
  const { phoneView } = useImageContext();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // "Selected Works" already has its own dedicated wordmark ("Mate
  // Kalicz" -> slideshow) / "Selected Works" split on desktop; on
  // phone both collapse onto "/", so the separate link is only
  // shown on desktop.
  const navCategories = CATEGORIES.filter(c => c.key !== 'selected-works');

  // Every item (wordmark included) is a direct child of .container now,
  // spread evenly across the full bar with justify-content:space-between
  // — "Selected Works"/"Information" no longer cluster together at the
  // right edge with the wordmark isolated on the left. Shortened to
  // "Selected"/"Info" so the now-wider gaps between items don't read as
  // uneven label lengths.
  return (
    <div className='container'>
      <Link to='/' className='word' onClick={scrollToTop}>
        Mate Kalicz
      </Link>

      {!phoneView && (
        <NavLink
          to='/selected-works'
          className={({ isActive }) => `link${isActive ? ' active' : ''}`}>
          Selected
        </NavLink>
      )}

      {navCategories.map(({ key, label, path }) => (
        <NavLink
          key={key}
          to={path}
          className={({ isActive }) => `link${isActive ? ' active' : ''}`}>
          {label}
        </NavLink>
      ))}

      <a onClick={onContactClick} className='link info-link'>
        Info
      </a>
    </div>
  );
};
