import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Projects from 'scenes/projects';

const sampleProject = {
  id: `sample`,
  title: `Sample Project`,
  shortDescription: `A sample`,
  image: `https://res.cloudinary.com/oleksiikachan/image/upload/sample.png`,
};

describe(`Projects`, () => {
  it(`links a card to the project when the project has a link`, () => {
    const link = { url: `https://example.com/app`, name: `View the app` };
    render(
      <Projects
        data={{ title: `Projects`, projects: [{ ...sampleProject, link }] }}
      />
    );

    expect(screen.getByRole(`link`, { name: `View the app` })).toHaveAttribute(
      `href`,
      `https://example.com/app`
    );
  });

  it(`shows a card without a link when the project has none`, () => {
    render(
      <Projects data={{ title: `Projects`, projects: [sampleProject] }} />
    );

    expect(
      screen.getByRole(`heading`, { name: `Sample Project` })
    ).toBeInTheDocument();
    expect(screen.queryByRole(`link`)).toBeNull();
  });
});
