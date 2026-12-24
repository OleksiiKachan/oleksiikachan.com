import Image from 'next/image';
import Link from 'next/link';

import FeaturedProject from './components/featured-project';
import styles from './projects.module.scss';

type ProjectsProps = {
  data: {
    title: string;
    projects: Array<{
      id: string;
      title: string;
      shortDescription: string;
      longDescription: string;
      image: string;
      featured?: boolean;
      page?: string;
      link?: { url: string; name: string };
    }>;
  };
};

const Projects = ({ data: { title, projects } }: ProjectsProps) => {
  const featured = projects.find((project) => project.featured);
  const others = projects.filter((project) => project !== featured);

  return (
    <div className={styles.container}>
      <h1>{title}</h1>
      {featured && <FeaturedProject project={featured} />}
      <ol>
        {others.map((item) => (
          <li key={item.id}>
            <article className={styles.projectCard}>
              <Image
                alt=""
                role="presentation"
                src={item.image}
                width={800}
                height={480}
                priority
              />
              <hgroup>
                <h2>{item.title}</h2>
                <p>{item.shortDescription}</p>
                {item.page && (
                  <Link
                    href={item.page}
                    aria-label={`Read more about ${item.title}`}
                  >
                    Read more
                  </Link>
                )}
              </hgroup>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Projects;
