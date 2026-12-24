import { describe, it, expect } from 'vitest';
import robots from './robots';
import sitemap from './sitemap';

describe(`sitemap`, () => {
  it(`lists every public page`, () => {
    expect(sitemap().map(({ url }) => url)).toEqual([
      `https://www.oleksiikachan.com/about`,
      `https://www.oleksiikachan.com/projects`,
      `https://www.oleksiikachan.com/timeline`,
      `https://www.oleksiikachan.com/projects/wonder-nandu`,
      `https://www.oleksiikachan.com/projects/nobul-ab-testing`,
    ]);
  });
});

describe(`robots`, () => {
  it(`points search engines to the sitemap`, () => {
    expect(robots().sitemap).toBe(`https://www.oleksiikachan.com/sitemap.xml`);
  });
});
