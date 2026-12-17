import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://victoriaghoos.com';

/**
 * Tells Google which address is the real one for each page. The portfolio is reachable as /home,
 * /home/ and /index.html, and while the intro is switched off / sends visitors on to /home.
 * Without a canonical link Google picks one of them itself and reports the others as duplicates.
 */
export default function CanonicalLink({ introShown }: { introShown: boolean }) {
  const { pathname } = useLocation();

  useEffect(() => {
    let path = pathname.replace(/\/+$/, '') || '/';
    if (path === '/index.html' || (path === '/' && !introShown)) path = '/home';

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = `${SITE_URL}${path}`;
  }, [pathname, introShown]);

  return null;
}
