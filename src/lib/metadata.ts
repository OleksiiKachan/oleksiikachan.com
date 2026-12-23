import type { Metadata } from 'next';

import { siteUrl } from 'lib/site-url';

const DEFAULT_SHARE_IMAGE = `/images/share/default.png`;
const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };
const DEFAULT_SUFFIX = `Software Developer`;
const DEFAULT_DESCRIPTION = `My name is Oleksii Kachan and I'm a software developer`;

type BuildMetadataOptions = {
  suffix?: string;
  description?: string;
  path?: string;
  shareImage?: string;
};

export const buildMetadata = ({
  suffix = DEFAULT_SUFFIX,
  description = DEFAULT_DESCRIPTION,
  path,
  shareImage = DEFAULT_SHARE_IMAGE,
}: BuildMetadataOptions): Metadata => {
  const title = `Oleksii Kachan | ${suffix}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: siteUrl(shareImage), ...SHARE_IMAGE_SIZE, alt: title }],
      ...(path !== undefined && { url: siteUrl(path) }),
    },
  };
};
