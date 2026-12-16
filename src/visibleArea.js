// Shortest slice worth placing a modal in: about the least height the
// Holiday Shinny modal fits in without scrolling.
const MIN_HEIGHT = 490;

// Where on this page the visitor is actually looking.
//
// In Wix this page is an iframe stretched to its full content height, so
// `position: fixed` centres on the whole section — on a phone that can be
// a screen or more away from the button that was tapped. The parent's
// scroll position is off limits (cross-origin), but IntersectionObserver
// still clips to the real screen, so its rect gives the visible slice.
//
// Resolves to { top, height } in px, or null when there is nothing to
// correct for (opened directly, or scrolled fully off screen).
export function measureVisibleArea() {
  if (window.parent === window) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    const observer =
      new IntersectionObserver(
        ([entry]) => {
          observer.disconnect();

          if (!entry.isIntersecting) {
            resolve(null);
            return;
          }

          const rect =
            entry.intersectionRect;

          const height = Math.min(
            window.innerHeight,
            Math.max(
              rect.height,
              MIN_HEIGHT,
            ),
          );

          resolve({
            top: Math.min(
              rect.top,
              window.innerHeight - height,
            ),
            height,
          });
        },
      );

    observer.observe(
      document.getElementById("root"),
    );
  });
}
