import { StrictMode } from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderToString } from 'react-dom/server';
import { cleanup, render } from '@testing-library/react';
import { Analytics } from 'analytics';

const BROWSER = `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36`;

const visitAs = (userAgent: string) =>
  vi.spyOn(window.navigator, `userAgent`, `get`).mockReturnValue(userAgent);

const gtmSources = () =>
  Array.from(
    document.querySelectorAll<HTMLScriptElement>(
      `script[src*="googletagmanager.com"]`
    )
  ).map((script) => script.src);

beforeEach(() => {
  vi.stubEnv(`NEXT_PUBLIC_GTM_ID`, `GTM-TEST`);
});

afterEach(() => {
  cleanup();
  document.head.innerHTML = ``;
  document.body.innerHTML = ``;
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe(`Analytics`, () => {
  it(`loads GTM for a normal browser`, () => {
    visitAs(BROWSER);
    render(<Analytics />);
    expect(gtmSources()).toEqual([
      `https://www.googletagmanager.com/gtm.js?id=GTM-TEST`,
    ]);
  });

  it.each([
    [
      `Googlebot`,
      `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)`,
    ],
    [`a generic spider`, `SomeSpider/1.0`],
    [`Lighthouse`, `Mozilla/5.0 Chrome-Lighthouse`],
    [`Pinterest`, `Pinterest/0.2 (+http://www.pinterest.com/bot.html)`],
  ])(`does not load GTM for %s`, (_name, userAgent) => {
    visitAs(userAgent);
    render(<Analytics />);
    expect(gtmSources()).toEqual([]);
  });

  it(`does not load GTM when the GTM ID is not set`, () => {
    vi.stubEnv(`NEXT_PUBLIC_GTM_ID`, undefined);
    visitAs(BROWSER);
    render(<Analytics />);
    expect(gtmSources()).toEqual([]);
  });

  it(`loads GTM once when React runs effects twice`, () => {
    visitAs(BROWSER);
    render(
      <StrictMode>
        <Analytics />
      </StrictMode>
    );
    expect(gtmSources()).toHaveLength(1);
  });

  it(`loads GTM when the user agent is empty`, () => {
    visitAs(``);
    render(<Analytics />);
    expect(gtmSources()).toHaveLength(1);
  });

  it(`puts no GTM tag in the server HTML`, () => {
    visitAs(BROWSER);
    expect(renderToString(<Analytics />)).not.toContain(`googletagmanager`);
  });
});
