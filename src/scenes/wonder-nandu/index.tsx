import Image from 'next/image';
import Link from 'next/link';

import type { WonderNanduData } from 'data/wonder-nandu';

import FeatureTour from './components/feature-tour';
import ScoringDemo from './components/scoring-demo';
import styles from './wonder-nandu.module.scss';

type WonderNanduProps = {
  project: {
    title: string;
    shortDescription: string;
    image: string;
    link?: { url: string; name: string };
  };
  data: WonderNanduData;
};

const WonderNandu = ({ project, data }: WonderNanduProps) => (
  <div className={styles.container}>
    <Link href="/projects" className={styles.back}>
      All projects
    </Link>

    <header className={styles.hero}>
      <div className={styles.heroText}>
        <h1>{project.title}</h1>
        <p>{project.shortDescription}</p>
        {project.link && (
          <Link href={project.link.url} target="_blank">
            {project.link.name}
          </Link>
        )}
      </div>
      <Image
        alt=""
        role="presentation"
        src={project.image}
        width={1040}
        height={960}
        sizes="(max-width: 1024px) 100vw, 560px"
        priority
      />
    </header>

    <section className={styles.prose}>
      <h2>Why I built it</h2>
      {data.why.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>

    <section className={styles.scoring}>
      <div>
        <h2>{data.problem.title}</h2>
        {data.problem.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <ScoringDemo demo={data.demo} />
    </section>

    <FeatureTour title={project.title} features={data.features} />

    <div className={styles.columns}>
      <section>
        <h2>{`How it's built`}</h2>
        <p>{data.build.text}</p>
        <ul className={styles.stack}>
          {data.build.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Timeline</h2>
        <ol className={styles.milestones}>
          {data.milestones.map(({ date, text }) => (
            <li key={date}>
              <b>{date}</b>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  </div>
);

export default WonderNandu;
