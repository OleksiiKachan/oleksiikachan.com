import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import RequestTrace from 'scenes/nobul-ab-testing/components/request-trace';

const parts = [
  { id: `page`, lane: `Page` },
  { id: `backend`, lane: `Backend` },
];

const calls = [
  {
    from: `page`,
    to: `backend`,
    label: `Which group?`,
    decision: {
      title: `The backend picks`,
      why: `One record.`,
      cost: `One more request.`,
    },
  },
  {
    from: `backend`,
    to: `page`,
    label: `Group B`,
    decision: { title: `The split is a setting`, why: `It can change.` },
  },
  { from: `page`, to: `backend`, label: `Done` },
];

describe(`RequestTrace`, () => {
  it(`lists the calls in order, each with its direction and its decision`, () => {
    render(<RequestTrace parts={parts} calls={calls} />);

    const [ask, answer, done] = screen.getAllByRole(`listitem`);

    expect(within(ask).getByText(`Which group?`)).toBeInTheDocument();
    expect(within(ask).getByText(`Page to Backend`)).toBeInTheDocument();
    expect(
      within(ask).getByRole(`heading`, { name: `The backend picks` })
    ).toBeInTheDocument();
    expect(within(ask).getByText(`One more request.`)).toBeInTheDocument();

    expect(within(answer).getByText(`Backend to Page`)).toBeInTheDocument();
    expect(
      within(answer).getByRole(`heading`, { name: `The split is a setting` })
    ).toBeInTheDocument();
    expect(within(answer).queryByText(`Cost:`)).toBeNull();

    expect(within(done).queryByRole(`heading`)).toBeNull();
  });
});
