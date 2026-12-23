import { act } from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import FeatureTour from './index';

const features = [`First`, `Second`].map((name) => ({
  name,
  text: `${name} text`,
  points: [`${name} point`],
  image: `/images/${name}.png`,
}));

afterEach(() => vi.unstubAllGlobals());

describe(`FeatureTour`, () => {
  it(`shows the screenshot of the feature the visitor scrolls to`, () => {
    let scrollTo = (_step: Element) => {};
    vi.stubGlobal(
      `IntersectionObserver`,
      class {
        constructor(
          onChange: (
            entries: Array<{ isIntersecting: boolean; target: Element }>
          ) => void
        ) {
          scrollTo = (target) => onChange([{ isIntersecting: true, target }]);
        }
        observe() {}
        disconnect() {}
      }
    );
    render(<FeatureTour title="App" features={features} />);
    const shown = () =>
      screen.getByTestId(`tour-phone`).querySelector(`[data-active="true"]`);
    expect(shown()).toHaveAttribute(`src`, expect.stringContaining(`First`));

    const second = screen
      .getByRole(`heading`, { name: `Second` })
      .closest(`li`) as HTMLElement;
    act(() => scrollTo(second));

    expect(shown()).toHaveAttribute(`src`, expect.stringContaining(`Second`));
  });
});
