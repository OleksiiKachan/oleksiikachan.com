import ReactMarkdown from 'react-markdown';

import SocialButton from 'components/social-button';
import type { AboutData } from 'data/about';

import BeyondCodeSection from './components/beyond-code-section';
import EngineeringSection from './components/engineering-section';
import Header from './components/header';
import styles from './about.module.scss';

type AboutProps = {
  data: AboutData;
};

const About = ({ data }: AboutProps) => {
  return (
    <>
      <Header data={data} />
      <div className={styles.paragraph}>
        <ReactMarkdown>{data.intro}</ReactMarkdown>
      </div>
      <div className={styles.sections}>
        <EngineeringSection
          skills={data.engineering.skills}
          certifications={data.engineering.certifications}
        />
        <BeyondCodeSection
          roles={data.beyondCode.roles}
          certifications={data.beyondCode.certifications}
        />
      </div>
      <ul className={styles.socialMedia}>
        <li>
          <h3>{`Follow me:`}</h3>
        </li>
        {data.links.map((link) => (
          <li key={link.type}>
            <SocialButton type={link.type} href={link.href} />
          </li>
        ))}
        <li className={styles.email}>
          <a href={`mailto:${data.email}`}>{data.email}</a>
        </li>
      </ul>
    </>
  );
};

export default About;
