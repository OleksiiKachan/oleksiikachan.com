type PartId = `middleware` | `page` | `backend` | `strapi` | `analytics`;

export type Part = {
  id: string;
  lane: string;
  name: string;
  owns: string;
  text: string;
};

export type Call = {
  from: string;
  to: string;
  label: string;
  decision?: { title: string; why: string; cost?: string };
};

export type Visit = {
  name: string;
  middleware: string;
  backend: string;
  page: string;
};

export type NobulAbTestingData = {
  summary: string;
  problem: ReadonlyArray<string>;
  // The order of the parts is the order of the lanes in the request trace.
  parts: ReadonlyArray<Part & { id: PartId }>;
  calls: ReadonlyArray<Call & { from: PartId; to: PartId }>;
  visits: ReadonlyArray<Visit>;
  stack: ReadonlyArray<string>;
  usedOn: ReadonlyArray<string>;
};

export const nobulAbTesting: NobulAbTestingData = {
  summary: `An experiment platform built into our CMS, with one owner for every fact`,
  problem: [
    `Product managers at Nobul, a real estate marketplace, needed to define and run experiments themselves. Their pages already lived in Strapi, our CMS. Optimizely and LaunchDarkly would have added a second place to manage the same content.`,
    `So a team of three built the engine into the stack we had. The main design question was who owns what: who knows the visitor, who picks the group, and who holds the content.`,
  ],
  parts: [
    {
      id: `middleware`,
      lane: `Middleware`,
      name: `Next.js middleware`,
      owns: `Identity`,
      text: `Gives every visitor a UUID on the first request, before any page code runs.`,
    },
    {
      id: `page`,
      lane: `Page`,
      name: `React page`,
      owns: `Rendering`,
      text: `One experiments context asks for the group and the content. Page components only receive the version to show.`,
    },
    {
      id: `backend`,
      lane: `Backend`,
      name: `Backend`,
      owns: `Assignment`,
      text: `The only place that picks a group, with an even or a Bayesian distribution. It saves the choice and returns the same answer every time.`,
    },
    {
      id: `strapi`,
      lane: `Strapi`,
      name: `Strapi`,
      owns: `Definition`,
      text: `Experiments, page versions and split ratios are content models. Product managers edit them like any other content.`,
    },
    {
      id: `analytics`,
      lane: `Analytics`,
      name: `Google Analytics`,
      owns: `Measurement`,
      text: `Receives conversion events.`,
    },
  ],
  calls: [
    {
      from: `middleware`,
      to: `page`,
      label: `Page request, with a UUID`,
      decision: {
        title: `The group belongs to the ID, not the account`,
        why: `A visitor can arrive anonymous and sign in later. When they do, the ID and the group stay, so nobody sees both versions.`,
        cost: `Identity has to exist before the first page, so it moved out of the page and into middleware.`,
      },
    },
    {
      from: `page`,
      to: `backend`,
      label: `Which group has this ID?`,
      decision: {
        title: `The backend picks the group`,
        why: `There is a single record of who is in which group, so every page gets the same answer.`,
        cost: `One more request before the page knows its version.`,
      },
    },
    {
      from: `backend`,
      to: `page`,
      label: `Group B, saved`,
      decision: {
        title: `The distribution is a setting`,
        why: `The first version split visitors 50/50. Our data science team then suggested a Bayesian distribution, which usually sent more visitors to the new version. We made the type configurable. Conversions still went to Google Analytics, but our backend calculated the groups.`,
      },
    },
    {
      from: `page`,
      to: `strapi`,
      label: `Content for group B`,
      decision: {
        title: `Experiments are content, not code`,
        why: `A product manager can define and change an experiment without a developer.`,
        cost: `The page depends on the CMS at run time to know what to show.`,
      },
    },
    {
      from: `strapi`,
      to: `page`,
      label: `Version B of the page`,
      decision: {
        title: `Build it, do not buy it`,
        why: `Product managers keep one tool. The version they test is the same content they already edit.`,
        cost: `We own assignment, tracking and maintenance.`,
      },
    },
    { from: `page`, to: `analytics`, label: `Conversion event` },
  ],
  visits: [
    {
      name: `First visit`,
      middleware: `No ID yet. Creates one.`,
      backend: `No group yet. Picks B and saves it.`,
      page: `Shows version B`,
    },
    {
      name: `Return visit`,
      middleware: `Finds the ID. Keeps it.`,
      backend: `Finds the saved group. Returns B.`,
      page: `Shows version B`,
    },
    {
      name: `After sign-in`,
      middleware: `Same ID, now signed in.`,
      backend: `Finds the saved group. Returns B.`,
      page: `Shows version B`,
    },
  ],
  stack: [`Next.js`, `React`, `Strapi`, `Google Analytics`],
  usedOn: [`Property search`, `Home value estimate`, `Agent list`, `Sign-up`],
};
