import type { Certification, Role } from 'data/about';

import Certifications from '../certifications';
import styles from './beyond-code-section.module.scss';

type BeyondCodeSectionProps = {
  roles: ReadonlyArray<Role>;
  certifications: ReadonlyArray<Certification>;
};

const BeyondCodeSection = ({
  roles,
  certifications,
}: BeyondCodeSectionProps) => {
  return (
    <section className={styles.container}>
      <p className={styles.eyebrow}>{`BEYOND CODE`}</p>
      <ul className={styles.roles}>
        {roles.map((role) => (
          <li
            key={`${role.title}-${role.org}`}
          >{`${role.title} — ${role.org}`}</li>
        ))}
      </ul>
      <Certifications certifications={certifications} />
    </section>
  );
};

export default BeyondCodeSection;
