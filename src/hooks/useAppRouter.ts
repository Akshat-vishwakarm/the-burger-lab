import { useCallback, useEffect, useState } from 'react';

export type AppRoute = '/' | '/about' | '/menu';

function normalizePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about') return '/about';
  if (clean === '/menu') return '/menu';
  return '/';
}

export function useAppRouter() {
  const [route, setRoute] = useState<AppRoute>(() => normalizePath(window.location.pathname));
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (target: AppRoute) => {
      const normalized = normalizePath(target);
      if (normalized === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setIsTransitioning(true);
      window.setTimeout(() => {
        window.history.pushState({}, '', normalized);
        setRoute(normalized);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        window.requestAnimationFrame(() => {
          setIsTransitioning(false);
        });
      }, 170);
    },
    [route],
  );

  return { route, navigate, isTransitioning };
}
