'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

import type { Feature } from 'data/wonder-nandu';

import styles from './feature-tour.module.scss';

type FeatureTourProps = {
  title: string;
  features: ReadonlyArray<Feature>;
};

const SCREENSHOT = { width: 720, height: 1565 };

const FeatureTour = ({ title, features }: FeatureTourProps) => {
  const [active, setActive] = useState(0);
  const steps = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(steps.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) =>
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => setActive(items.indexOf(entry.target))),
      // Only the middle of the screen counts, so one step is active at a time.
      { rootMargin: `-49% 0px -49% 0px` }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.phone} data-testid="tour-phone" aria-hidden="true">
        {features.map(({ name, image }, index) => (
          <Image
            key={name}
            alt=""
            src={image}
            {...SCREENSHOT}
            sizes="280px"
            data-active={index === active}
          />
        ))}
      </div>
      <ol ref={steps}>
        {features.map(({ name, text, points, image }, index) => (
          <li key={name} data-active={index === active}>
            <h2>{name}</h2>
            <p>{text}</p>
            <ul>
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Image
              alt={`${title}: ${name}`}
              src={image}
              {...SCREENSHOT}
              sizes="280px"
            />
          </li>
        ))}
      </ol>
    </section>
  );
};

export default FeatureTour;
