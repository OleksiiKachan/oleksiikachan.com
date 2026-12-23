import { describe, it, expect } from 'vitest';
import { buildMetadata } from 'lib/metadata';

describe(`buildMetadata`, () => {
  it(`title follows "Oleksii Kachan | suffix" format`, () => {
    const result = buildMetadata({ suffix: `About`, description: `desc` });
    expect(result.title).toBe(`Oleksii Kachan | About`);
  });

  it(`with path: includes openGraph with correct title, description, url, image`, () => {
    const result = buildMetadata({
      suffix: `About`,
      description: `My description`,
      path: `/about`,
    });
    expect(result.openGraph).toBeDefined();
    expect(result.openGraph?.title).toBe(`Oleksii Kachan | About`);
    expect(result.openGraph?.description).toBe(`My description`);
    expect(result.openGraph?.url).toBe(`https://www.oleksiikachan.com/about`);
    expect(result.openGraph?.images).toEqual([
      {
        url: `https://www.oleksiikachan.com/images/share/default.png`,
        width: 1200,
        height: 630,
        alt: `Oleksii Kachan | About`,
      },
    ]);
  });

  it(`without path: the share card matches the page and has no url`, () => {
    const result = buildMetadata({ suffix: `404`, description: `Not found` });
    expect(result.openGraph?.title).toBe(`Oleksii Kachan | 404`);
    expect(result.openGraph?.description).toBe(`Not found`);
    expect(result.openGraph).not.toHaveProperty(`url`);
  });

  it(`without suffix and description: uses the site defaults`, () => {
    const result = buildMetadata({ path: `/about` });
    expect(result.title).toBe(`Oleksii Kachan | Software Developer`);
    expect(result.description).toBe(
      `My name is Oleksii Kachan and I'm a software developer`
    );
    expect(result.openGraph?.title).toBe(`Oleksii Kachan | Software Developer`);
  });

  it(`with its own share image: uses it instead of the default`, () => {
    const result = buildMetadata({
      suffix: `Project`,
      description: `A project`,
      path: `/projects/foo`,
      shareImage: `/images/share/foo.png`,
    });
    expect(result.openGraph?.images).toEqual([
      expect.objectContaining({
        url: `https://www.oleksiikachan.com/images/share/foo.png`,
      }),
    ]);
  });
});
