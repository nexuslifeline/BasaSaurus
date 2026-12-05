import type { Href } from 'expo-router';

type NavigationRouter = {
  canGoBack?: () => boolean;
  back?: () => void;
  navigate: (href: Href) => void;
  dismissTo?: (href: Href) => void;
  replace: (href: Href) => void;
};

/**
 * Go to the logical parent screen.
 *
 * We intentionally do NOT rely on router.back()/canGoBack() as primary behavior:
 * on web those are unreliable and often skip the previous in-app screen
 * (or fall through to /home). Parent routes match the app tree:
 * home ← map ← game, home ← settings/collection.
 */
export function safeGoBack(router: NavigationRouter, parent: Href) {
  try {
    if (typeof router.dismissTo === 'function') {
      router.dismissTo(parent);
      return;
    }
  } catch {
    // Fall through to navigate.
  }

  router.navigate(parent);
}
