export const styles = {
  container: {
    // The Menu bar above it now takes real space (it's no longer a
    // fixed overlay), so the slideshow only needs to fill what's left
    // of the viewport.
    height: 'calc(100dvh - var(--nav-h, 29px))',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    padding: '48px 20px',
  },
  // Used when the slideshow is embedded inside a category page
  // (Event / Table / On Set) instead of owning the full viewport.
  // Keeps the same inset as the homepage's own slideshow (`padding`
  // below, inherited from `container`) so a photo renders at the
  // same on-screen size on both — without this, the embedded one
  // filled its box edge-to-edge and looked noticeably bigger.
  embeddedContainer: {
    height: '100%',
  },
  image: {},
};
