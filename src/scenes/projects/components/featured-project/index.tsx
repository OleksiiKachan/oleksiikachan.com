import Image from 'next/image';
import Link from 'next/link';

import styles from './featured-project.module.scss';

type FeaturedProjectProps = {
  project: {
    title: string;
    shortDescription: string;
    longDescription: string;
    image: string;
    page?: string;
    link?: { url: string; name: string };
  };
};

const FeaturedProject = ({
  project: { title, shortDescription, longDescription, image, page, link },
}: FeaturedProjectProps) => (
  <article className={styles.container}>
    <div className={styles.text}>
      <h2>{title}</h2>
      <p className={styles.summary}>{shortDescription}</p>
      <p>{longDescription}</p>
      <div className={styles.links}>
        {page && <Link href={page}>Read more</Link>}
        {link && (
          <Link href={link.url} target="_blank">
            {link.name}
          </Link>
        )}
      </div>
    </div>
    <Image
      alt=""
      role="presentation"
      src={image}
      width={1040}
      height={960}
      sizes="(max-width: 1024px) 100vw, 560px"
      priority
    />
  </article>
);

export default FeaturedProject;
