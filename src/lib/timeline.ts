import type { Project, ProjectId } from 'data/projects';
import type { EducationEntry, ExperienceEntry, Period } from 'data/timeline';

export type TimelineEntry = {
  type: `education` | `work`;
  id: string;
  title: string;
  subtitle: string;
  dates: string;
  responsibilities: Array<string>;
  linkedProjects: Array<{ id: ProjectId; title: string }>;
};

type TimelineSources = {
  education: ReadonlyArray<EducationEntry>;
  experience: ReadonlyArray<ExperienceEntry>;
  projects: ReadonlyArray<Pick<Project, `id` | `title`>>;
};

const endYear = ({ end }: Period): number =>
  end === `present` ? Number.MAX_SAFE_INTEGER : end;

const formatPeriod = ({ start, end }: Period): string => {
  if (end === `present`) return `Since ${start}`;
  return start === end ? `${start}` : `${start}-${end}`;
};

const newestFirst = (a: Period, b: Period): number =>
  b.start - a.start || endYear(b) - endYear(a);

export const buildTimeline = ({
  education,
  experience,
  projects,
}: TimelineSources): Array<TimelineEntry> => {
  const projectIndex = new Map(projects.map((p) => [p.id, p.title]));

  const educationEntries = education.map((item) => ({
    period: item.period,
    type: `education` as const,
    id: item.id,
    title: item.school,
    subtitle: item.degree,
    dates: formatPeriod(item.period),
    responsibilities: [] as Array<string>,
    linkedProjects: [] as Array<{ id: ProjectId; title: string }>,
  }));

  const experienceEntries = experience.map((item) => {
    const linkedProjects = (item.projectIds ?? []).map((id) => {
      const title = projectIndex.get(id);
      if (!title) throw new Error(`Project "${id}" not found in projects data`);
      return { id, title };
    });
    return {
      period: item.period,
      type: `work` as const,
      id: item.id,
      title: item.company,
      subtitle: item.position,
      dates: formatPeriod(item.period),
      responsibilities: item.responsibilities,
      linkedProjects,
    };
  });

  return [...educationEntries, ...experienceEntries]
    .sort((a, b) => newestFirst(a.period, b.period))
    .map(({ period: _period, ...entry }) => entry);
};
