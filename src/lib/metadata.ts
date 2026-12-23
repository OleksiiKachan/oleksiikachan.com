import type { Metadata } from 'next';

const BASE_URL = `https://oleksiikachan.com`;
const OG_LOGO = `https://res.cloudinary.com/oleksiikachan/image/upload/v1546142703/portfolio/images/logo/logo_portrait_dark.svg`;
const DEFAULT_SUFFIX = `Software Developer`;
const DEFAULT_DESCRIPTION = `My name is Oleksii Kachan and I'm a software developer`;

type BuildMetadataOptions = {
  suffix?: string;
  description?: string;
  path?: string;
  ogImage?: string;
};

export const buildMetadata = ({
  suffix = DEFAULT_SUFFIX,
  description = DEFAULT_DESCRIPTION,
  path,
  ogImage = OG_LOGO,
}: BuildMetadataOptions): Metadata => {
  const title = `Oleksii Kachan | ${suffix}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [ogImage],
      ...(path !== undefined && { url: `${BASE_URL}${path}` }),
    },
  };
};
