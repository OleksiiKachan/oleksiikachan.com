import { describe, it, expect } from 'vitest';
import type { EducationEntry, ExperienceEntry } from 'data/timeline';
import { buildTimeline } from 'lib/timeline';

const school = (overrides: Partial<EducationEntry> = {}): EducationEntry => ({
  id: `school`,
  school: `School`,
  degree: `Degree`,
  department: `Department`,
  program: `Program`,
  period: { start: 2010, end: 2014 },
  ...overrides,
});

const job = (overrides: Partial<ExperienceEntry> = {}): ExperienceEntry => ({
  id: `job`,
  company: `Company`,
  position: `Position`,
  period: { start: 2015, end: 2016 },
  responsibilities: [],
  ...overrides,
});

const build = (sources: Partial<Parameters<typeof buildTimeline>[0]>) =>
  buildTimeline({ education: [], experience: [], projects: [], ...sources });

describe(`buildTimeline`, () => {
  it(`puts the newest start year first`, () => {
    const entries = build({
      education: [school({ id: `degree`, period: { start: 2017, end: 2019 } })],
      experience: [
        job({ id: `long-running`, period: { start: 2015, end: `present` } }),
        job({ id: `recent`, period: { start: 2024, end: 2025 } }),
      ],
    });
    expect(entries.map((e) => e.id)).toEqual([
      `recent`,
      `degree`,
      `long-running`,
    ]);
  });

  it(`puts the later end first when start years match`, () => {
    const entries = build({
      experience: [
        job({ id: `one-year`, period: { start: 2017, end: 2017 } }),
        job({ id: `current`, period: { start: 2017, end: `present` } }),
        job({ id: `two-years`, period: { start: 2017, end: 2019 } }),
      ],
    });
    expect(entries.map((e) => e.id)).toEqual([
      `current`,
      `two-years`,
      `one-year`,
    ]);
  });

  it.each([
    [`a finished range`, { start: 2019, end: 2023 }, `2019-2023`],
    [`a single year`, { start: 2017, end: 2017 }, `2017`],
    [
      `a current position`,
      { start: 2023, end: `present` as const },
      `Since 2023`,
    ],
  ])(`labels %s`, (_name, period, label) => {
    const [entry] = build({ experience: [job({ period })] });
    expect(entry.dates).toBe(label);
  });

  it(`links the projects of a job by title`, () => {
    const [entry] = build({
      experience: [job({ projectIds: [`rpod`, `agw`] })],
      projects: [
        { id: `agw`, title: `AGW` },
        { id: `rpod`, title: `Hyperloop rPod` },
      ],
    });
    expect(entry.linkedProjects).toEqual([
      { id: `rpod`, title: `Hyperloop rPod` },
      { id: `agw`, title: `AGW` },
    ]);
  });

  it(`links no projects when a job lists none`, () => {
    const [entry] = build({ experience: [job()] });
    expect(entry.linkedProjects).toEqual([]);
  });

  it(`throws when a job lists an unknown project`, () => {
    expect(() =>
      build({ experience: [job({ projectIds: [`rpod`] })], projects: [] })
    ).toThrow(`Project "rpod" not found in projects data`);
  });

  it(`describes a job by company, position and responsibilities`, () => {
    const [entry] = build({
      experience: [job({ responsibilities: [`Build things`] })],
    });
    expect(entry).toMatchObject({
      type: `work`,
      title: `Company`,
      subtitle: `Position`,
      responsibilities: [`Build things`],
    });
  });

  it(`describes education by school and degree, without responsibilities`, () => {
    const [entry] = build({ education: [school()] });
    expect(entry).toMatchObject({
      type: `education`,
      title: `School`,
      subtitle: `Degree`,
      responsibilities: [],
    });
  });
});
