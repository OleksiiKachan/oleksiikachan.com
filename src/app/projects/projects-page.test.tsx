import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import ProjectsPage from './page';

describe(`Projects page`, () => {
  it(`shows Wonder Nandu first, with a link to the App Store`, () => {
    render(<ProjectsPage />);

    const [firstCard] = screen.getAllByRole(`article`);

    expect(
      within(firstCard).getByRole(`heading`, { name: `Wonder Nandu` })
    ).toBeInTheDocument();
    expect(
      within(firstCard).getByRole(`link`, { name: `View on the App Store` })
    ).toHaveAttribute(
      `href`,
      `https://apps.apple.com/us/app/wonder-nandu/id6511787720`
    );
  });

  it(`links Wonder Nandu to its own page`, () => {
    render(<ProjectsPage />);

    expect(screen.getByRole(`link`, { name: `Read more` })).toHaveAttribute(
      `href`,
      `/projects/wonder-nandu`
    );
  });
});
