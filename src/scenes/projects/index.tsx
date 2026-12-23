import Image from 'next/image';
import Link from 'next/link';

import styles from './projects.module.scss';

type ProjectsProps = {
  data: {
    title: string;
    projects: Array<{
      id: string;
      title: string;
      shortDescription: string;
      image: string;
      link?: { url: string; name: string };
    }>;
  };
};

const Projects = ({ data: { title, projects } }: ProjectsProps) => {
  return (
    <div className={styles.container}>
      <h1>{title}</h1>
      <ol>
        {projects.map((item) => (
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
                {item.link && (
                  <Link href={item.link.url} target="_blank">
                    {item.link.name}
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
