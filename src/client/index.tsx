'use client';

import Header from 'components/header';
import { MainLayout, MainContent } from 'layout/main';

type AppProps = {
  children: React.ReactNode;
};

const App = ({ children }: AppProps) => {
  return (
    <MainLayout>
      <Header />
      <MainContent>{children}</MainContent>
    </MainLayout>
  );
};

export default App;
