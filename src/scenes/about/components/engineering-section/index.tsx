import type { Certification } from 'data/about';

import Certifications from '../certifications';
import Skills from '../skills';
import styles from './engineering-section.module.scss';

type EngineeringSectionProps = {
  skills: ReadonlyArray<string>;
  certifications: ReadonlyArray<Certification>;
};

const EngineeringSection = ({
  skills,
  certifications,
}: EngineeringSectionProps) => {
  return (
    <section className={styles.panel}>
      <p className={styles.eyebrow}>{`ENGINEERING`}</p>
      <Skills skills={skills} />
      <Certifications certifications={certifications} />
    </section>
  );
};

export default EngineeringSection;
