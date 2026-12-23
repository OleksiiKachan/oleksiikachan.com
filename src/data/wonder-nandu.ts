export type Feature = {
  name: string;
  text: string;
  points: ReadonlyArray<string>;
  image: string;
};

export type NanduLink = {
  kind: `element` | `connection`;
  points: number;
};

export type NanduDemo = {
  moves: ReadonlyArray<{
    code: string;
    name: string;
    links: ReadonlyArray<NanduLink>;
  }>;
  limits: { element: number; connection: number };
  initial: ReadonlyArray<string>;
};

export type WonderNanduData = {
  why: ReadonlyArray<string>;
  features: ReadonlyArray<Feature>;
  demo: NanduDemo;
  problem: { title: string; paragraphs: ReadonlyArray<string> };
  build: { text: string; stack: ReadonlyArray<string> };
  milestones: ReadonlyArray<{ date: string; text: string }>;
};

export const wonderNandu: WonderNanduData = {
  why: [
    `I am a wushu athlete. Nandu are the difficulty elements of a wushu routine, and each one adds to the score.`,
    `To plan a routine today, most athletes either find someone who already knows the nandu tables, or spend a lot of time learning them. Then they need a calculator, a pen and paper every time they want to work out a score.`,
    `I built Wonder Nandu to do that work. I also see the sport from the organizer's side, as VP of Technical at WushuCanada and VP of Competition at WushuOntario.`,
  ],
  features: [
    {
      name: `Building a routine`,
      text: `An athlete starts with an event and a ruleset, then adds difficulty elements from the IWUF catalog. The app shows only the elements and connections that event allows, and the score changes with every choice.`,
      points: [
        `Balances, leg techniques, jumps and tumbling`,
        `Drag elements into the order you perform them`,
        `Switch an element off to compare two versions of a routine`,
        `The bar at the bottom shows how close you are to the limit`,
      ],
      image: `/images/projects/wonder-nandu/scoring.png`,
    },
    {
      name: `Deductions`,
      text: `A difficult element only pays off if the judges accept it. For every element and connection in a routine, the app lists what makes it fail and what costs points. This covers the 2024 rules.`,
      points: [
        `Difficulty criteria, such as too many run-up steps or not enough rotation`,
        `Quality of movement deductions, such as a bent supporting leg`,
        `Only the rules that match your event and your elements`,
      ],
      image: `/images/projects/wonder-nandu/deductions.png`,
    },
    {
      name: `Compulsory movements`,
      text: `Difficulty is only one part of a routine. Each event also requires a set of basic techniques, and forgetting one is an easy mistake. The app keeps the full list next to the score.`,
      points: [
        `Hand shapes, fist techniques, stances and more`,
        `The list follows the event and the ruleset year`,
        `Put the movements in the order you perform them`,
      ],
      image: `/images/projects/wonder-nandu/compulsory.png`,
    },
    {
      name: `Athletes`,
      text: `A coach rarely works with one routine. The app groups routines by athlete, so a whole team fits on one phone.`,
      points: [
        `Several routines for each athlete, one for each event or competition`,
        `Move or copy a routine to another athlete`,
        `Element names in Pinyin, English or Chinese, or two of them side by side`,
      ],
      image: `/images/projects/wonder-nandu/routines.png`,
    },
  ],
  // Codes, names and points (in hundredths) from the IWUF 2024 Changquan catalog.
  demo: {
    moves: [
      {
        code: `323C + 6`,
        name: `Tornado Kick 720° + Cross-Legged Sitting`,
        links: [
          { kind: `element`, points: 40 },
          { kind: `connection`, points: 20 },
        ],
      },
      {
        code: `312A + 323A`,
        name: `Jumping Front Slap Kick + Tornado Kick 360°`,
        links: [
          { kind: `element`, points: 20 },
          { kind: `connection`, points: 10 },
          { kind: `element`, points: 20 },
        ],
      },
      {
        code: `133B`,
        name: `Forward Leaning Balance with Arms Outspread`,
        links: [{ kind: `element`, points: 30 }],
      },
      {
        code: `244B`,
        name: `Front Sweep 900°`,
        links: [{ kind: `element`, points: 30 }],
      },
      {
        code: `324C`,
        name: `Jumping Lotus Kick 720°`,
        links: [{ kind: `element`, points: 40 }],
      },
    ],
    limits: { element: 140, connection: 60 },
    initial: [`323C + 6`, `312A + 323A`],
  },
  problem: {
    title: `The hard part: scoring`,
    paragraphs: [
      `A nandu is not a simple list of moves. An element can chain into a connection, and that connection can chain further. For example, a tornado kick (323C) scores 0.40. Landing it in a cross-legged sit (+6) adds 0.20.`,
      `The totals also have limits: 1.40 for elements and 0.60 for connections. Anything above them does not count. The app follows each chain, applies the limits, and shows what counts at competition.`,
    ],
  },
  build: {
    text: `The app works offline and needs no account. Routines stay on the device.`,
    stack: [`React Native`, `Expo`, `TypeScript`, `Jest`, `Cypress`],
  },
  milestones: [
    { date: `June 2024`, text: `First commit` },
    { date: `July 2024`, text: `First release on the App Store` },
    {
      date: `October 2026`,
      text: `Version 1.4.0, with a Chinese interface and compulsory movements`,
    },
  ],
};
