// Runs after React has hydrated (and after every route change): starts clean
// mode if head.js turned it on for this document. Does nothing otherwise.
export function onRouteDidUpdate() {
  if (typeof window === 'undefined') return;
  const cleanMode = window.__subzerodevCleanMode;
  if (cleanMode) cleanMode.start();
}
