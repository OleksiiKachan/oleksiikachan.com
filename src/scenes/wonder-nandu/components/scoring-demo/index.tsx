'use client';

import { useState } from 'react';

import type { NanduDemo, NanduLink } from 'data/wonder-nandu';

import styles from './scoring-demo.module.scss';

type ScoringDemoProps = {
  demo: NanduDemo;
};

// Points are whole hundredths, so sums stay exact.
const formatPoints = (points: number) => (points / 100).toFixed(2);

const sumOf = (links: ReadonlyArray<NanduLink>, kind: NanduLink[`kind`]) =>
  links
    .filter((link) => link.kind === kind)
    .reduce((total, link) => total + link.points, 0);

const ScoringDemo = ({
  demo: { moves, limits, initial },
}: ScoringDemoProps) => {
  const [chosen, setChosen] = useState(initial);

  const toggle = (code: string) =>
    setChosen(
      chosen.includes(code)
        ? chosen.filter((other) => other !== code)
        : [...chosen, code]
    );

  const links = moves
    .filter(({ code }) => chosen.includes(code))
    .flatMap((move) => move.links);
  const declared = {
    element: sumOf(links, `element`),
    connection: sumOf(links, `connection`),
  };
  const counted = {
    element: Math.min(declared.element, limits.element),
    connection: Math.min(declared.connection, limits.connection),
  };
  const total = counted.element + counted.connection;
  const lost = declared.element + declared.connection - total;

  return (
    <div className={styles.container}>
      <p className={styles.hint}>Try it: tick the moves in your routine</p>
      <ul>
        {moves.map((move) => (
          <li key={move.code}>
            <label>
              <input
                type="checkbox"
                checked={chosen.includes(move.code)}
                onChange={() => toggle(move.code)}
              />
              <span>
                <b>{move.code}</b>
                <small>{move.name}</small>
              </span>
              <span className={styles.points}>
                {move.links
                  .map(({ points }) => formatPoints(points))
                  .join(` + `)}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className={styles.score} role="status">
        <strong>{formatPoints(total)}</strong>
        <div>
          <span>{`Elements ${formatPoints(counted.element)} / ${formatPoints(limits.element)}`}</span>
          <span>{`Connections ${formatPoints(counted.connection)} / ${formatPoints(limits.connection)}`}</span>
          {lost > 0 && (
            <b>{`${formatPoints(lost)} over the limit, not counted`}</b>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScoringDemo;
