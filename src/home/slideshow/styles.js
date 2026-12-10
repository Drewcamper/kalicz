export const styles = {
  container: {
    // The Menu bar above it now takes real space (it's no longer a
    // fixed overlay), so the slideshow only needs to fill what's left
    // of the viewport. Also subtracts both --slideshow-chrome-top and
    // --slideshow-chrome-bottom (see index.css) — the same total
    // amount a category page's own section-head + margins take out of
    // its embedded slideshow's height — purely so a photo renders at
    // the same on-screen SIZE on the home page as it does on Event /
    // Table / On Set; the home page has no section-head of its own,
    // so without this the image here simply had more room and
    // rendered visibly larger. See homeContainer below for matching
    // its on-screen POSITION too.
    height:
      'calc(100dvh - var(--nav-h, 30px) - var(--slideshow-chrome-top, 60px) - var(--slideshow-chrome-bottom, 40px))',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    padding: '48px 20px',
  },
  // Used when the slideshow is embedded inside a category page
  // (Event / Table / On Set) instead of owning the full viewport. The
  // wrapping .category-slideshow div already sizes itself to the
  // matching height (see category/styles.css), so this just fills it.
  embeddedContainer: {
    height: '100%',
  },
  // Used on the home page (the opposite case from embeddedContainer —
  // no section-head sits above this slideshow in the document). With
  // only `container`'s height matched to a category page's, the home
  // slideshow was the same size but still started right under the
  // Menu bar, sitting visibly higher than the embedded one (which
  // starts lower, below a section-head). Pushing it down by
  // --slideshow-chrome-top — the same space a section-head + its own
  // margins take up — lines up both slideshows' top AND bottom edges,
  // not just their height.
  homeContainer: {
    marginTop: 'var(--slideshow-chrome-top, 60px)',
  },
  image: {},
};
