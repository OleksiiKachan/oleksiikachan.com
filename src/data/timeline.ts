import type { ProjectId } from 'data/projects';

export type Period = {
  start: number;
  end: number | `present`;
};

export type EducationEntry = {
  id: string;
  school: string;
  degree: string;
  department: string;
  program: string;
  period: Period;
};

export type ExperienceEntry = {
  id: string;
  company: string;
  position: string;
  period: Period;
  responsibilities: Array<string>;
  projectIds?: Array<ProjectId>;
};

export const education: ReadonlyArray<EducationEntry> = [
  {
    id: `kpi`,
    school: `National Technical University of Ukraine "Kyiv Polytechnic Institute"`,
    degree: `Bachelor of Software Engineering`,
    department: `Faculty of Informatics and Computer Science, Department of Technical Cybernetics`,
    program: `Software Engineering`,
    period: { start: 2013, end: 2017 },
  },
  {
    id: `humber-degree`,
    school: `The Humber Institute of Technology and Advanced Learning`,
    degree: `Ontario Graduate Certificate`,
    department: `School of Media Studies & Information Technology`,
    program: `Information Technology Solutions`,
    period: { start: 2017, end: 2019 },
  },
];

export const experience: ReadonlyArray<ExperienceEntry> = [
  {
    id: `wonder-nandu`,
    company: `Wonder Nandu`,
    position: `Creator`,
    period: { start: 2024, end: `present` },
    responsibilities: [
      `Designed, built and published a mobile app that scores wushu routines before competition`,
      `Covers all 11 IWUF events and the 2019 and 2024 rulesets`,
      `Applies the competition score limits and lists the possible deductions`,
      `Works in English and Chinese`,
    ],
  },
  {
    id: `kontynium-treyd`,
    company: `Ltd. "Kontynium-Treyd"`,
    position: `Technician Programmer of administrative and economic department`,
    period: { start: 2014, end: 2014 },
    responsibilities: [
      `System administration of the enterprise using 1C: Enterprise (ERP-like platform)`,
      `Maintenance of computers, peripheral and specialized equipment (common printers, Zebra printers, electronic scales, fiscal cash registers, etc.)`,
    ],
  },
  {
    id: `rloop`,
    company: `rLoop Incorporated`,
    position: `Software and Systems Engineer`,
    period: { start: 2016, end: 2017 },
    responsibilities: [
      `Software and Systems engineer in rLoop Inc as a team member for SpaceX Hyperloop Contest`,
      `Create & maintain design documentation (e.g. Final Design Report)`,
      `UX research`,
      `UI wireframing`,
      `Ground Station System design`,
      `Awards: Best Non-University team at the Design Weekend for SpaceX Hyperloop Competition, Pod Innovation Award`,
    ],
    projectIds: [`rpod`],
  },
  {
    id: `olsom`,
    company: `OLSOM L.L.C`,
    position: `Software Engineer`,
    period: { start: 2017, end: 2017 },
    responsibilities: [
      `Development and maintenance of the company's products: AGW Automitive Manufacturing Solution; TDM (Tools Data Manager) for automotive industry`,
      `Development and maintenance of the client projects based on company's products (1-3-tier automotive manufacturers (Volkswagen, Opel, Tesla, etc.)`,
      `Development of minor outsourced  projects`,
      `Development of internal tools`,
    ],
    projectIds: [`agw`, `tdm`],
  },
  {
    id: `nobul`,
    company: `Nobul Technologies`,
    position: `Software Developer`,
    period: { start: 2019, end: 2023 },
    responsibilities: [
      `Worked closely with the product team on new features`,
      `Created and implemented a custom A/B testing engine with strapi CMS and React`,
      `Together with another developer, migrated the entire frontend from vanilla React to NextJS`,
      `Improved deployment process by cutting time from more than 7 minutes to under 5 minutes`,
      `Developed custom DevOps tool called "Plumber" which is integrated with github, jira, slack, GCP`,
      `Sole owner/developer for out CMS - Strapi`,
      `Developed, maintained, and integrated all the analytics tools - Universal GA, GA4, GTM, Fullstory, Sentry, Criteo, Google Ads, Facebook Pixel, Twitter Pixel, Quora Pixel, Qualaroo, Trustpilot`,
    ],
    projectIds: [`nobul-web`, `nobul-plumber`, `nobul-ab-testing`],
  },
  {
    id: `humber-prof`,
    company: `The Humber Institute of Technology and Advanced Learning`,
    position: `Part-Time Professor`,
    period: { start: 2022, end: 2023 },
    responsibilities: [`Teaching XML and JS course`],
  },
  {
    id: `flowspace`,
    company: `Flowspace`,
    position: `Senior Software Engineer`,
    period: { start: 2023, end: `present` },
    responsibilities: [
      `Full-stack feature development across React/TypeScript frontend and Ruby on Rails backend`,
      `System architecture design and cross-team technical planning`,
      `Led migrations and codebase refactors to improve maintainability and developer experience`,
      `Performance improvements and infrastructure optimization`,
    ],
  },
];
