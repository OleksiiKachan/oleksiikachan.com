import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { wonderNandu } from 'data/wonder-nandu';
import ScoringDemo from './index';

const renderDemo = () => {
  render(<ScoringDemo demo={wonderNandu.demo} />);
  return userEvent.setup();
};

const move = (code: string) =>
  screen.getByRole(`checkbox`, { name: (name) => name.startsWith(code) });

describe(`ScoringDemo`, () => {
  it(`starts with two moves and their score`, () => {
    renderDemo();

    expect(screen.getAllByRole(`checkbox`, { checked: true })).toHaveLength(2);
    expect(screen.getByRole(`status`)).toHaveTextContent(`1.10`);
    expect(screen.getByRole(`status`)).toHaveTextContent(
      `Elements 0.80 / 1.40`
    );
    expect(screen.getByRole(`status`)).toHaveTextContent(
      `Connections 0.30 / 0.60`
    );
  });

  it(`shows each part of a chain`, () => {
    renderDemo();

    expect(screen.getByText(`0.20 + 0.10 + 0.20`)).toBeInTheDocument();
  });

  it(`removes a move from the score when the visitor clears it`, async () => {
    const user = renderDemo();

    await user.click(move(`323C + 6`));

    expect(screen.getByRole(`status`)).toHaveTextContent(`0.50`);
  });

  it(`does not count points over the limit`, async () => {
    const user = renderDemo();

    await user.click(move(`133B`));
    await user.click(move(`244B`));
    expect(screen.getByRole(`status`)).not.toHaveTextContent(`over the limit`);

    await user.click(move(`324C`));

    expect(screen.getByRole(`status`)).toHaveTextContent(`1.70`);
    expect(screen.getByRole(`status`)).toHaveTextContent(
      `0.40 over the limit, not counted`
    );
  });
});
