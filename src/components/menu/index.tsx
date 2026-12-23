'use client';

import { useState } from 'react';

import NavButton from './components/navigation-button';
import Navigation from './components/navigation';

const Menu = () => {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <NavButton opened={opened} onClick={() => setOpened(!opened)} />
      <Navigation opened={opened} onClick={() => setOpened(false)} />
    </>
  );
};

export default Menu;
