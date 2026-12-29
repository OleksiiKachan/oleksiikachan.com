import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import About from 'scenes/about';

const sample = {
  name: `Sample Person`,
  title: `Engineer`,
  company: `Sample Company`,
  location: `Toronto`,
  image: `https://res.cloudinary.com/oleksiikachan/image/upload/sample.jpg`,
  intro: `Hello`,
  engineering: {
    skills: [`SQL`],
    certifications: [{ name: `GraphQL Course`, issuer: `Apollo`, year: 2025 }],
  },
  beyondCode: {
    roles: [{ title: `Coach`, org: `Sample Club` }],
    certifications: [{ name: `Rescue Diver`, issuer: `PADI`, year: 2022 }],
  },
  email: `someone@example.com`,
  links: [],
};

const sectionUnder = (label: string) =>
  within(screen.getByText(label).closest(`section`) as HTMLElement);

describe(`About`, () => {
  it(`shows each certification in its own section`, () => {
    render(<About data={sample} />);

    const engineering = sectionUnder(`ENGINEERING`);
    const beyondCode = sectionUnder(`BEYOND CODE`);

    expect(engineering.getByText(`GraphQL Course`)).toBeInTheDocument();
    expect(engineering.queryByText(`Rescue Diver`)).toBeNull();
    expect(beyondCode.getByText(`Rescue Diver`)).toBeInTheDocument();
    expect(beyondCode.queryByText(`GraphQL Course`)).toBeNull();
  });

  it(`offers an email link`, () => {
    render(<About data={sample} />);

    expect(
      screen.getByRole(`link`, { name: `someone@example.com` })
    ).toHaveAttribute(`href`, `mailto:someone@example.com`);
  });
});
