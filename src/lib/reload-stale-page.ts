const KEY = "stale-page-reload";
const RETRY_AFTER_MS = 10_000;

/**
 * A deploy removes the old page files, so a tab opened before it can't load its
 * next page. Reload to get the new version. If that didn't help, stop and let
 * the error screen show.
 */
export const reloadStalePage = (): void => {
  const last = Number(sessionStorage.getItem(KEY));
  if (Date.now() - last < RETRY_AFTER_MS) {
    return;
  }
  sessionStorage.setItem(KEY, String(Date.now()));
  window.location.reload();
};
