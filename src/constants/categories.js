// Single source of truth for the site's photo categories.
// Adding a new category later = add one entry here (plus a route in
// App.jsx and a case in Menu, if it should be nav-visible).

export const CATEGORIES = [
  // key AND path renamed from 'index'/'/index' to 'selected-works'/
  // '/selected-works' (Dec 2026) to match the label people actually
  // see. The old '/index' URL is intentionally not redirected —
  // App.jsx's catch-all route sends it to '/' like any other unknown
  // path. Existing image documents were migrated from
  // category: 'index' to category: 'selected-works' in the same
  // change (see the project's commit history / Claude session notes
  // for the migration run).
  { key: 'selected-works', label: 'Selected Works', path: '/selected-works' },
  { key: 'onset', label: 'On Set', path: '/on-set' },
  { key: 'table', label: 'Table', path: '/table' },
  { key: 'event', label: 'Event', path: '/event' },
];

export const CATEGORY_KEYS = CATEGORIES.map(c => c.key);

export const DEFAULT_CATEGORY = 'selected-works';

export const getCategoryLabel = key =>
  CATEGORIES.find(c => c.key === key)?.label || key;
