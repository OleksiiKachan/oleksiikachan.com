import { describe, it, expect, vi } from 'vitest';
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Menu from 'components/menu';

vi.mock(`next/navigation`, () => ({ usePathname: () => `/timeline` }));

vi.mock(`next/link`, () => ({
  default: ({
    onClick,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      {...props}
      onClick={(event) => {
        event.preventDefault();
        onClick?.(event);
      }}
    />
  ),
}));

const menuButton = () => screen.getByRole(`button`, { name: `menu` });

describe(`Menu`, () => {
  it(`hides the links until the visitor opens it`, async () => {
    const user = userEvent.setup();
    render(<Menu />);
    expect(screen.queryByRole(`navigation`)).toBeNull();

    await user.click(menuButton());

    expect(
      screen.getAllByRole(`link`).map((link) => link.getAttribute(`href`))
    ).toEqual([`/about`, `/projects`, `/timeline`]);
  });

  it(`marks the current page`, async () => {
    const user = userEvent.setup();
    render(<Menu />);

    await user.click(menuButton());

    expect(screen.getByRole(`link`, { current: `page` })).toHaveTextContent(
      `Timeline`
    );
  });

  it(`closes when the visitor clicks the button again`, async () => {
    const user = userEvent.setup();
    render(<Menu />);
    await user.click(menuButton());

    await user.click(menuButton());

    await waitForElementToBeRemoved(() => screen.queryByRole(`navigation`));
  });

  it(`closes when the visitor follows a link`, async () => {
    const user = userEvent.setup();
    render(<Menu />);
    await user.click(menuButton());

    await user.click(screen.getByRole(`link`, { name: `Projects` }));

    await waitForElementToBeRemoved(() => screen.queryByRole(`navigation`));
  });

  it(`moves keyboard focus from the button to the first link`, async () => {
    const user = userEvent.setup();
    render(<Menu />);
    await user.click(menuButton());

    await user.tab();

    expect(screen.getByRole(`link`, { name: `About me` })).toHaveFocus();
  });
});
