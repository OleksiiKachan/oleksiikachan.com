import Link from 'next/link';

import type { NobulAbTestingData } from 'data/nobul-ab-testing';

import RequestTrace from './components/request-trace';
import styles from './nobul-ab-testing.module.scss';

type NobulAbTestingProps = {
  title: string;
  data: NobulAbTestingData;
};

const NobulAbTesting = ({ title, data }: NobulAbTestingProps) => (
  <div className={styles.container}>
    <Link href="/projects" className={styles.back}>
      All projects
    </Link>
    <header className={styles.hero}>
      <h1>{title}</h1>
      <p>{data.summary}</p>
    </header>
    <section className={styles.prose}>
      <h2>The problem</h2>
      {data.problem.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </section>
    <section className={styles.panel}>
      <h2>One owner for every fact</h2>
      <ul className={styles.parts}>
        {data.parts.map(({ id, owns, name, text }) => (
          <li key={id}>
            <p className={styles.owns}>{owns}</p>
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
    <section>
      <h2>One request, and the decisions inside it</h2>
      <RequestTrace parts={data.parts} calls={data.calls} />
    </section>
    <section className={styles.panel}>
      <h2>Same visitor, three visits, one group</h2>
      <ol className={styles.visits}>
        {data.visits.map(({ name, middleware, backend, page }) => (
          <li key={name}>
            <h3>{name}</h3>
            <dl>
              <dt>Middleware</dt>
              <dd>{middleware}</dd>
              <dt>Backend</dt>
              <dd>{backend}</dd>
              <dt>Page</dt>
              <dd>{page}</dd>
            </dl>
          </li>
        ))}
      </ol>
    </section>
    <div className={styles.facts}>
      <p>
        <b>Built with</b> {data.stack.join(`, `)}
      </p>
      <p>
        <b>Ran on</b> {data.usedOn.join(`, `)}
      </p>
    </div>
  </div>
);

export default NobulAbTesting;
