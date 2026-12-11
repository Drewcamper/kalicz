import './App.css';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { useState, useEffect } from 'react';

import { Admin } from './admin/Admin';
import IndexPage from './home/index/IndexPage';
import { Menu } from './home/menu';
import Contacts from './home/contacts';
import { Slideshow } from './home/slideshow';
import CategoryPage from './home/category/CategoryPage';
import { Signature } from './home/signature';

import { ImageProvider, useImageContext } from './context';

// React Router never scrolls for you on navigation — it only swaps
// which route's element is mounted, and the browser leaves the
// scroll position exactly where it was. Clicking from Table (say,
// scrolled down into its grid) to Event landed on Event's page still
// scrolled just as far down, instead of at its own top. This has no
// visible markup of its own (renders nothing) — it exists purely for
// the effect below, reset to the top of the document on every route
// change.
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppContent = () => {
  const [showContact, setShowContact] = useState(false);
  const { phoneView } = useImageContext();

  const handleContactClick = () => {
    setShowContact(prev => !prev);
  };

  return (
    <>
      <ScrollToTop />

      <div className={`app-backdrop${showContact ? ' app-backdrop--blurred' : ''}`}>
        <Menu onContactClick={handleContactClick} />

        <Routes>
          {/* Base route */}
          <Route path='/' element={phoneView ? <IndexPage /> : <Slideshow />} />

          {/* Selected Works route: desktop only. Was '/index' — renamed
              (Dec 2026) to match the page's actual name; the old path is
              intentionally NOT redirected, so it now falls through to
              the catch-all below. */}
          <Route
            path='/selected-works'
            element={phoneView ? <Navigate to='/' replace /> : <IndexPage />}
          />

          {/* Category routes: Event / Table / On Set. Each CategoryPage
              gets a `key` matching its category — without it, React
              Router reuses the very same CategoryPage instance when you
              click from one of these to another (they're the same
              component type in the same spot in the tree), so its
              internal state doesn't reset: the lazy-loaded full-res
              images stay cached under their slot numbers (1, 2, 3…),
              which every category restarts from, so the grid kept
              showing the previous category's actual photos where the
              slot numbers matched. The key forces a clean remount on
              every switch.

              eyebrow numbers match the Menu bar's actual left-to-right
              nav order (Selected Works, On Set, Table, Event) — 01 is
              implicitly Selected Works (IndexPage, no eyebrow of its
              own), so On Set=02, Table=03, Event=04. These two were
              swapped before (Event='02', On Set='04'), left over from
              before the nav was reordered. */}
          <Route
            path='/event'
            element={<CategoryPage key='event' category='event' eyebrow='04' />}
          />
          <Route
            path='/table'
            element={<CategoryPage key='table' category='table' eyebrow='03' />}
          />
          <Route
            path='/on-set'
            element={<CategoryPage key='onset' category='onset' eyebrow='02' />}
          />

          {/* Admin route */}
          <Route path='/admin' element={<Admin />} />

          {/* Fallback */}
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>

        <Signature />
      </div>

      {/* Always mounted (not just while open) so it can transition both
          in AND out — see Contacts' own transition.css. */}
      <Contacts visible={showContact} handleContactClick={handleContactClick} />
    </>
  );
};

function App() {
  return (
    <ImageProvider>
      <Router>
        <div
          style={{
            minHeight: '100dvh',
            // '100vw' includes the scrollbar's own width in most
            // browsers, which was pushing the page wider than the
            // actual viewport (a faint horizontal overflow you could
            // nudge the page sideways to see). '100%' of the flex
            // body correctly excludes it.
            width: '100%',
          }}>
          <AppContent />
        </div>
      </Router>
    </ImageProvider>
  );
}

export default App;
