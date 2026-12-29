import { useCallback, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** Height of the fixed marketing header, so anchored sections aren't hidden. */
const NAV_OFFSET = 84;

/** Splits a router target such as `/#pricing` into its path and hash. */
function splitTarget(to: string) {
  const hashIndex = to.indexOf("#");
  return {
    path: (hashIndex === -1 ? to : to.slice(0, hashIndex)) || "/",
    hash: hashIndex === -1 ? "" : to.slice(hashIndex),
  };
}

/** Scrolls to the element a `#hash` points at. Returns false if it isn't mounted yet. */
export function scrollToHash(hash: string, behavior: ScrollBehavior = "smooth") {
  const id = hash.replace(/^#/, "");
  if (!id) return false;

  const el = document.getElementById(id);
  if (!el) return false;

  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET,
    behavior,
  });
  return true;
}

export function scrollToTop(behavior: ScrollBehavior = "smooth") {
  window.scrollTo({ top: 0, behavior });
}

/**
 * React Router doesn't act on the `#hash` part of a location, so links such as
 * `/#pricing` land on the page without moving. This watches the location and
 * scrolls for them, retrying for a few frames while the section mounts.
 *
 * Arriving from another page jumps straight to the target; moving within the
 * page you're already on animates.
 */
export function useHashScroll() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const behavior: ScrollBehavior =
      previousPath.current === pathname ? "smooth" : "auto";
    previousPath.current = pathname;

    if (!hash) {
      scrollToTop(behavior);
      return;
    }

    let frame = 0;
    let attempts = 0;
    const attempt = () => {
      if (scrollToHash(hash, behavior) || attempts++ > 60) return;
      frame = requestAnimationFrame(attempt);
    };
    attempt();

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
}

/**
 * A link pointing at the location you're already on — the logo on the home
 * page, or Pricing once the URL is already `/#pricing` — produces no location
 * change, so nothing moves. Returns a click handler that scrolls for that case;
 * anything that does change the location is left to `useHashScroll`.
 */
export function useSamePageNav() {
  const { pathname, hash: currentHash } = useLocation();

  return useCallback(
    (to: string) => {
      const { path, hash } = splitTarget(to);
      if (pathname !== path || currentHash !== hash) return;
      if (hash) scrollToHash(hash);
      else scrollToTop();
    },
    [pathname, currentHash]
  );
}
