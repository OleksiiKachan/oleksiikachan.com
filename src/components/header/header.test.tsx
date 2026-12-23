import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, it, expect, vi, afterEach } from 'vitest';
import Header from 'components/header';

const PHONE_WIDTH = 375;

const matchesPhone = (query: string) => {
  const max = /max-width:\s*(\d+)px/.exec(query);
  const min = /min-width:\s*(\d+)px/.exec(query);
  return (
    (!max || PHONE_WIDTH <= Number(max[1])) &&
    (!min || PHONE_WIDTH >= Number(min[1]))
  );
};

const renderOnServer = (element: React.ReactElement) => {
  const browserWindow = window;
  vi.stubGlobal(`window`, undefined);
  const html = renderToString(element);
  vi.stubGlobal(`window`, browserWindow);
  return html;
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe(`Header`, () => {
  it(`hydrates on a phone without a mismatch`, async () => {
    const container = document.createElement(`div`);
    container.innerHTML = renderOnServer(<Header />);

    vi.stubGlobal(`IS_REACT_ACT_ENVIRONMENT`, true);
    vi.stubGlobal(`matchMedia`, (query: string) => ({
      matches: matchesPhone(query),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    const reportedMismatch = vi
      .spyOn(console, `error`)
      .mockImplementation(() => {});
    const root = await act(async () => hydrateRoot(container, <Header />));

    expect(reportedMismatch).not.toHaveBeenCalled();
    act(() => root.unmount());
  });
});
