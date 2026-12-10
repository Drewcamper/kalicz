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

  // A full edge-to-edge even spread (every item, wordmark included, as
  // a direct flex child of .container) was tried and reverted — back
  // to the original grouping: wordmark pinned left, every nav link
  // grouped together in its own `.links` box pinned right. The
  // shortened labels ("Selected"/"Info") stayed.
  return (
    <div className='container'>
      <Link to='/' className='word' onClick={scrollToTop}>
        Mate Kalicz
      </Link>

      <div className='links'>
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
    </div>
  );
};
