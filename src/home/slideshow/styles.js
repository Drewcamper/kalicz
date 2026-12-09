export const styles = {
  container: {
    // The Menu bar above it now takes real space (it's no longer a
    // fixed overlay), so the slideshow only needs to fill what's left
    // of the viewport. Also subtracts --slideshow-chrome (see
    // index.css) — the same amount a category page's own section-head
    // + margins take out of its embedded slideshow's height — purely
    // so a photo renders at the same on-screen size on the home page
    // as it does on Event / Table / On Set; the home page has no
    // section-head of its own, so without this the image here simply
    // had more room and rendered visibly larger.
    height: 'calc(100dvh - var(--nav-h, 22px) - var(--slideshow-chrome, 75px))',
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
  image: {},
};
