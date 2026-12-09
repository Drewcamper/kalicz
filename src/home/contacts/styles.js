export const styles = {
  // No backdrop at all — only a fixed, full-viewport, invisible layer
  // whose one job is to catch a click outside the star and close it.
  // Flex-centers the star so it never needs its own fixed/centering
  // math, and it ignores scroll entirely (no overflow of its own),
  // which is what keeps it pinned to the middle of the screen while
  // the actual page scrolls underneath.
  scrim: {
    position: 'fixed',
    inset: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },

  starWrap: {
    position: 'relative',
    // 5% larger than the previous 398/85.68vw/857 cap (all three values
    // scaled together so responsive behavior stays consistent).
    width: 'clamp(418px, 89.96vw, 900px)',
    cursor: 'default',
  },

  starImg: {
    // Positioned (not just in-flow) so it reliably stacks above
    // starHalo below regardless of DOM order — a positioned box always
    // paints over a static one. Still sizes the wrap normally since
    // `relative` never leaves the flow.
    position: 'relative',
    zIndex: 1,
    display: 'block',
    width: '100%',
    height: 'auto',
    userSelect: 'none',
    pointerEvents: 'none',
    // Same brightness(0)->invert(1) silhouette technique as before, but
    // settling a touch darker (0.97 -> #f7f7f7 rather than 0.982's
    // #fafafa) — per feedback the star had faded into the halo/backdrop
    // blur almost entirely; this plus the tightened, higher-opacity
    // halo below (was scale(1.12)/opacity:0.1/blur(44px), now a close
    // contour rather than a wide diffuse glow) makes the star read as
    // a clearly defined shape again instead of a bare whisper.
    filter: 'brightness(0) invert(1) brightness(0.97)',
  },

  // A larger, heavily blurred copy of the exact same artwork, pinned
  // behind the sharp star (same box via inset:0, since starWrap's
  // height comes from the in-flow starImg above). Scaling it up before
  // blurring lets the glow bleed out past the star's own edges instead
  // of just softening them in place. Fades in/out together with the
  // rest of the overlay (transition.css) rather than having motion of
  // its own.
  starHalo: {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    width: '100%',
    height: '100%',
    userSelect: 'none',
    pointerEvents: 'none',
    // Pulled in tight against the star's own edge (was scale(1.12)) so
    // this reads as a crisp contour line rather than a wide ambient
    // glow, with a much shorter blur radius (was blur(44px)) and
    // higher opacity (was 0.1) to match — see starImg's comment above.
    transform: 'scale(1.015)',
    opacity: 0.25,
    filter: 'brightness(0) invert(1) brightness(0.97) blur(6px)',
  },

  // Positioning context for the two text blocks below. Padding here
  // would NOT inset absolutely-positioned children (they size against
  // the padding box, which equals the border box with no border set —
  // padding only insets in-flow children), so the side margin is set
  // directly on introduction/refers below instead.
  // zIndex explicit and higher than starImg's — without it this sits
  // at the same default stacking level as starHalo (zIndex: 0), while
  // starImg's zIndex: 1 would then paint the opaque star glyph OVER
  // the text, hiding it completely.
  starText: {
    position: 'absolute',
    zIndex: 2,
    inset: 0,
  },

  // Redesigned per the Swiss/"classic" direction: one short line
  // instead of two, set full-width (left/right:0) since it's now well
  // short of wrapping at any supported width — no side inset needed to
  // keep it off the star's narrower lower body. Sits in the star's
  // wide upper band (measured safe at 49% against the source artwork's
  // own silhouette, same way refers below was verified).
  introduction: {
    position: 'absolute',
    top: '49%',
    left: 0,
    right: 0,
    margin: 0,
    textAlign: 'center',
    fontFamily: "'helvetica-light', 'Helvetica Neue', Helvetica, Arial, sans-serif",
    // Was fontWeight: 100 / color: var(--soft) — at this small a size
    // a hairline weight barely covers enough pixels to read as dark
    // regardless of color, which is what made the text look faint even
    // after earlier opacity passes. Heavier weight + var(--ink) is what
    // actually reads as "blacker".
    fontWeight: 400,
    fontSize: 'clamp(7.5px, 1.05vw, 11px)',
    color: 'var(--ink)',
    opacity: 0.92,
  },

  // Verified against the star artwork's actual alpha mask (not just
  // eyeballed) to stay inside its solid body at every corner of the
  // rendered text box — left/right:20% is the safe inset at this
  // height, not the old 16%, and there's no translateY/vertical
  // centering trick: `top` is this block's own top edge.
  refers: {
    position: 'absolute',
    top: '60%',
    left: '20%',
    right: '20%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(3px, 0.5vw, 6px)',
    textAlign: 'center',
    fontFamily: "'helvetica-light', 'Helvetica Neue', Helvetica, Arial, sans-serif",
    // Was fontWeight: 100 / color: var(--soft) — see introduction above.
    fontWeight: 500,
    fontSize: 'clamp(6.5px, 0.9vw, 9.5px)',
    letterSpacing: '0.03em',
    color: 'var(--ink)',
    opacity: 1,
  },
};
