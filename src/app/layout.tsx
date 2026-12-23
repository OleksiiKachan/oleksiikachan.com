import { Analytics } from 'analytics';
import Header from 'components/header';
import { buildMetadata } from 'lib/metadata';

import 'styles/globals.scss';
import styles from './layout.module.scss';

export const metadata = buildMetadata({
  suffix: `Software Developer`,
  description: `My name is Oleksii Kachan and I'm a software developer`,
  path: ``,
});

type RootLayoutProps = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en">
    <body id="root">
      <Analytics />
      <Header />
      <main className={styles.content}>{children}</main>
    </body>
  </html>
);

export default RootLayout;
