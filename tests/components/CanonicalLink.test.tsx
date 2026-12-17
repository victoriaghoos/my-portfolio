import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CanonicalLink from '../../src/components/CanonicalLink';

const canonicalFor = (path: string, introShown = false) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <CanonicalLink introShown={introShown} />
    </MemoryRouter>,
  );
  return document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
};

describe('CanonicalLink', () => {
  afterEach(() => {
    document.head.querySelectorAll('link[rel="canonical"]').forEach((link) => link.remove());
  });

  it('points /home and its variants to /home', () => {
    expect(canonicalFor('/home')).toBe('https://victoriaghoos.com/home');
    expect(canonicalFor('/home/')).toBe('https://victoriaghoos.com/home');
    expect(canonicalFor('/index.html')).toBe('https://victoriaghoos.com/home');
  });

  it('points / to /home while the intro is switched off', () => {
    expect(canonicalFor('/')).toBe('https://victoriaghoos.com/home');
  });

  it('keeps / as its own page once the intro is back', () => {
    expect(canonicalFor('/', true)).toBe('https://victoriaghoos.com/');
  });

  it('keeps a single canonical link when the page changes', () => {
    canonicalFor('/home');
    canonicalFor('/notes/');
    const links = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
    expect(links).toHaveLength(1);
    expect(links[0].href).toBe('https://victoriaghoos.com/notes');
  });
});
