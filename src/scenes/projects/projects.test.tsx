import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Projects from 'scenes/projects';

const project = (id: string, title: string) => ({
  id,
  title,
  shortDescription: `${title} in short`,
  longDescription: `${title} in full`,
  image: `https://res.cloudinary.com/oleksiikachan/image/upload/${id}.png`,
});

const featured = {
  ...project(`main`, `Main Project`),
  featured: true,
  link: { url: `https://example.com/app`, name: `View the app` },
};

describe(`Projects`, () => {
  it(`shows the featured project once, above the list, with its full text and link`, () => {
    render(
      <Projects
        data={{
          title: `Projects`,
          projects: [project(`other`, `Other Project`), featured],
        }}
      />
    );

    const [first, ...rest] = screen.getAllByRole(`article`);

    expect(
      within(first).getByRole(`heading`, { name: `Main Project` })
    ).toBeInTheDocument();
    expect(within(first).getByText(`Main Project in full`)).toBeInTheDocument();
    expect(
      within(first).getByRole(`link`, { name: `View the app` })
    ).toHaveAttribute(`href`, `https://example.com/app`);
    expect(rest).toHaveLength(1);
    expect(
      within(screen.getByRole(`list`)).queryByText(`Main Project`)
    ).toBeNull();
  });

  it(`lists the other projects without links`, () => {
    render(
      <Projects
        data={{ title: `Projects`, projects: [project(`other`, `Other`)] }}
      />
    );

    expect(
      within(screen.getByRole(`list`)).getByRole(`heading`, { name: `Other` })
    ).toBeInTheDocument();
    expect(screen.queryByRole(`link`)).toBeNull();
  });

  it(`links a listed project to its own page when it has one`, () => {
    render(
      <Projects
        data={{
          title: `Projects`,
          projects: [
            { ...project(`other`, `Other`), page: `/projects/other` },
            project(`plain`, `Plain`),
          ],
        }}
      />
    );

    expect(screen.getAllByRole(`link`)).toHaveLength(1);
    expect(
      screen.getByRole(`link`, { name: `Read more about Other` })
    ).toHaveAttribute(`href`, `/projects/other`);
  });
});
