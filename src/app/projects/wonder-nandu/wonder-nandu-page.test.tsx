import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import WonderNanduPage from './page';

beforeEach(() => {
  vi.stubGlobal(
    `IntersectionObserver`,
    class {
      observe() {}
      disconnect() {}
    }
  );
});

afterEach(() => vi.unstubAllGlobals());

describe(`Wonder Nandu page`, () => {
  it(`introduces the app and links to the App Store`, () => {
    render(<WonderNanduPage />);

    expect(
      screen.getByRole(`heading`, { level: 1, name: `Wonder Nandu` })
    ).toBeInTheDocument();
    expect(
      screen.getByRole(`link`, { name: `View on the App Store` })
    ).toHaveAttribute(
      `href`,
      `https://apps.apple.com/us/app/wonder-nandu/id6511787720`
    );
  });

  it(`shows a described screenshot for each feature`, () => {
    render(<WonderNanduPage />);

    [
      `Building a routine`,
      `Deductions`,
      `Compulsory movements`,
      `Athletes`,
    ].forEach((name) => {
      expect(screen.getByRole(`heading`, { name })).toBeInTheDocument();
      expect(
        screen.getByRole(`img`, { name: `Wonder Nandu: ${name}` })
      ).toBeInTheDocument();
    });
  });

  it(`leads back to all projects`, () => {
    render(<WonderNanduPage />);

    expect(screen.getByRole(`link`, { name: `All projects` })).toHaveAttribute(
      `href`,
      `/projects`
    );
  });
});
