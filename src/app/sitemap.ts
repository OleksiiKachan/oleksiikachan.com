import type { MetadataRoute } from 'next';

import { ROUTES } from 'config/navigation';
import { getProjects } from 'data/projects';
import { siteUrl } from 'lib/site-url';

const sitemap = (): MetadataRoute.Sitemap => {
  const projectPages = getProjects().flatMap(({ page }) => page ?? []);

  return [...ROUTES, ...projectPages].map((path) => ({ url: siteUrl(path) }));
};

export default sitemap;
